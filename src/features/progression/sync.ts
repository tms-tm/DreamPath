import { getCareerById, resolveCareerId } from "@/content/careers";
import { getDataOwner, setDataOwner } from "@/features/auth/dataOwner";
import {
  computeLevel,
  computeSimulatedSalary,
  type SkillProgress,
} from "@/features/progression/math";
import { mergeProgress, type SavedProgress } from "@/features/progression/mergeProgress";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { SkillId } from "@/types/career";
import type { EducationLevel } from "@/features/profile/useProfileStore";

const DEFAULT_SKILLS: Record<SkillId, SkillProgress> = {
  "html-css": { xp: 0, competency: 0 },
  javascript: { xp: 0, competency: 0 },
  "problem-solving": { xp: 0, competency: 0 },
  communication: { xp: 0, competency: 0 },
  accessibility: { xp: 0, competency: 0 },
};

function getBaseSalary(careerId: string): number {
  return getCareerById(resolveCareerId(careerId))!.baseSalary;
}

/** Saves still on their way. An account is only read once they have landed. */
let pendingSaves: Promise<unknown> = Promise.resolve();

function trackSave(save: Promise<void>): Promise<void> {
  pendingSaves = Promise.allSettled([pendingSaves, save]);
  return save;
}

export function syncProfileToSupabase(fields: Parameters<typeof saveProfile>[0]): Promise<void> {
  return trackSave(saveProfile(fields));
}

async function saveProfile(fields: {
  username?: string;
  avatar_char?: string;
  education_level?: EducationLevel;
  favourite_subjects?: string[];
  active_career_id?: string;
  consent_accepted_at?: string | null;
  leaderboard_opt_in?: boolean;
  locale?: "en" | "ms";
}): Promise<void> {
  if (!isSupabaseConfigured()) return;
  const supabase = createSupabaseBrowserClient();
  if (!supabase) return;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || user.id !== getDataOwner()) return;

  await supabase.from("profiles").update(fields).eq("id", user.id);
}

export function syncProgressToSupabase(payload: Parameters<typeof saveProgress>[0]): Promise<void> {
  return trackSave(saveProgress(payload));
}

async function saveProgress(payload: {
  totalXp: number;
  simulatedSalary: number;
  currentLevel: number;
  streakDays: number;
  missionsCompleted: number;
  completedQuests: string[];
  completedActivityIds: string[];
  skills: Record<SkillId, SkillProgress>;
}): Promise<void> {
  if (!isSupabaseConfigured()) return;
  const supabase = createSupabaseBrowserClient();
  if (!supabase) return;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || user.id !== getDataOwner()) return;

  await supabase.from("user_progress").upsert(
    {
      id: user.id,
      total_xp: payload.totalXp,
      simulated_salary: payload.simulatedSalary,
      current_level: payload.currentLevel,
      streak_days: payload.streakDays,
      missions_completed: payload.missionsCompleted,
      completed_quests: payload.completedQuests,
      completed_activity_ids: payload.completedActivityIds,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" }
  );

  const skillRows = (Object.keys(payload.skills) as SkillId[]).map((skillId) => ({
    id: user.id,
    skill_id: skillId,
    xp: payload.skills[skillId]?.xp ?? 0,
    competency: payload.skills[skillId]?.competency ?? 0,
  }));

  if (skillRows.length > 0) {
    await supabase.from("user_skills").upsert(skillRows, { onConflict: "id,skill_id" });
  }
}

let deviceLanguageWins = false;

/**
 * Call before signing in from a screen with a language switch: whichever load runs first then keeps
 * the language the student is reading, and saves it to the account.
 */
export function keepChosenLanguage(): void {
  deviceLanguageWins = true;
}

/** Accounts already loaded, or loading, since the page opened. */
const loads = new Map<string, Promise<boolean>>();

/**
 * Loads an account into the stores, once per page load. Returns false, changing nothing, when the
 * account cannot be read completely. Until it succeeds nothing is saved to that account.
 */
export function hydrateFromSupabase(
  userId: string,
  options: { keepLocale?: boolean } = {}
): Promise<boolean> {
  const earlier = loads.get(userId);
  if (earlier && (getDataOwner() === userId || getDataOwner() === null)) return earlier;

  const load = loadAccount(userId, options.keepLocale ?? false)
    .catch(() => false)
    .then((loaded) => {
      if (!loaded) loads.delete(userId);
      return loaded;
    });
  loads.set(userId, load);
  return load;
}

/** Forgets earlier loads, so the next sign-in reads the account again. */
export function resetAccountLoads(): void {
  loads.clear();
}

async function loadAccount(userId: string, keepLocale: boolean): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;
  const supabase = createSupabaseBrowserClient();
  if (!supabase) return false;

  // Otherwise a choice made a moment ago could be replaced by the older saved one.
  await pendingSaves;

  const [profileResult, progressResult, skillsResult] = await Promise.all([
    supabase
      .from("profiles")
      .select(
        "username, avatar_char, education_level, favourite_subjects, active_career_id, leaderboard_opt_in, locale"
      )
      .eq("id", userId)
      .maybeSingle(),
    supabase
      .from("user_progress")
      .select(
        "total_xp, simulated_salary, current_level, streak_days, missions_completed, completed_quests, completed_activity_ids"
      )
      .eq("id", userId)
      .maybeSingle(),
    supabase.from("user_skills").select("skill_id, xp, competency").eq("id", userId),
  ]);

  const profileRow = profileResult.data;
  const progressRow = progressResult.data;
  // A failed read must never look like an empty account, or blank values would be saved over it.
  if (profileResult.error || progressResult.error || skillsResult.error) return false;
  if (!profileRow || !progressRow) return false;

  const [{ useProfileStore }, { useSettingsStore }, { useProgressionStore }, { useReadStore }] =
    await Promise.all([
      import("@/features/profile/useProfileStore"),
      import("@/features/settings/useSettingsStore"),
      import("@/features/progression/useProgressionStore"),
      import("@/features/notifications/useNotifications"),
    ]);

  const sameStudent = getDataOwner() === userId;
  if (!sameStudent) {
    // Whatever is in this browser belongs to someone else, or to nobody.
    useProfileStore.setState(useProfileStore.getInitialState(), true);
    useProgressionStore.setState(useProgressionStore.getInitialState(), true);
    useReadStore.setState(useReadStore.getInitialState(), true);
  }

  const careerId = resolveCareerId(profileRow.active_career_id);
  const nickname = profileRow.username ?? "Student";
  const avatarChar = profileRow.avatar_char ?? (nickname.charAt(0).toUpperCase() || "D");

  useProfileStore.setState({
    nickname,
    avatarChar,
    educationLevel: (profileRow.education_level as EducationLevel) ?? "Form 2",
    favouriteSubjects: Array.isArray(profileRow.favourite_subjects)
      ? profileRow.favourite_subjects
      : ["Mathematics", "Computing & Tech"],
    activeCareerId: careerId,
    leaderboardOptIn: Boolean(profileRow.leaderboard_opt_in),
  });

  const remoteSkills: Record<SkillId, SkillProgress> = { ...DEFAULT_SKILLS };
  for (const row of skillsResult.data ?? []) {
    const sid = row.skill_id as SkillId;
    if (sid in remoteSkills) {
      remoteSkills[sid] = { xp: row.xp ?? 0, competency: row.competency ?? 0 };
    }
  }

  const remote: SavedProgress = {
    totalXp: progressRow.total_xp ?? 0,
    skills: remoteSkills,
    completedQuests: Array.isArray(progressRow.completed_quests)
      ? progressRow.completed_quests
      : [],
    completedActivityIds: Array.isArray(progressRow.completed_activity_ids)
      ? progressRow.completed_activity_ids
      : [],
    missionsCompleted: progressRow.missions_completed ?? 0,
    streakDays: progressRow.streak_days ?? 0,
  };

  const local = useProgressionStore.getState();
  const next = sameStudent
    ? mergeProgress(
        {
          totalXp: local.totalXp,
          skills: local.skills,
          completedQuests: local.completedQuests,
          completedActivityIds: local.completedActivityIds,
          missionsCompleted: local.profile.missionsCompleted,
          streakDays: local.profile.streakDays,
        },
        remote
      )
    : remote;
  const simulatedSalary = computeSimulatedSalary(
    getBaseSalary(careerId),
    next.totalXp,
    next.skills
  );
  const currentLevel = computeLevel(next.totalXp);

  useProgressionStore.setState((prev) => ({
    totalXp: next.totalXp,
    simulatedSalary,
    skills: next.skills,
    completedQuests: next.completedQuests,
    completedActivityIds: next.completedActivityIds,
    profile: {
      ...prev.profile,
      name: nickname,
      avatarChar,
      activeCareerId: careerId,
      currentLevel,
      streakDays: next.streakDays,
      missionsCompleted: next.missionsCompleted,
    },
  }));
  setDataOwner(userId);

  if (keepLocale || deviceLanguageWins) {
    // The student has just chosen a language on screen; keep it and save it to the account.
    void syncProfileToSupabase({ locale: useSettingsStore.getState().locale });
  } else if (profileRow.locale === "en" || profileRow.locale === "ms") {
    useSettingsStore.setState({ locale: profileRow.locale });
  }

  // Send up anything earned on this device that never reached the account.
  if (sameStudent && JSON.stringify(next) !== JSON.stringify(remote)) {
    void syncProgressToSupabase({ ...next, simulatedSalary, currentLevel });
  }

  return true;
}
