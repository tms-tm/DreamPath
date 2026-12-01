import { useLayoutEffect, useState } from "react";
import { copy as shared } from "@/content/i18n/sections/shared";
import { RESUME_PERSONAS, type ResumeFields } from "@/content/resume-personas";
import { useSession } from "@/features/auth/useSession";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useProgressionStore } from "@/features/progression/useProgressionStore";
import { EMPTY_RESUME, findPersona, toLines, toSkillLevel } from "@/features/resume/model";
import { useHydrated } from "@/lib/useHydrated";
import { useLocale } from "@/lib/useLocale";
import type { SkillId } from "@/types/career";

export interface Entry {
  title: string;
  detail: string;
}

export interface LanguageEntry {
  name: string;
  level: number;
}

export type SkillGroup = "technical" | "soft";

export interface ResumeSkill {
  id: string;
  name: string;
  group: SkillGroup;
  level: number;
  enabled: boolean;
  custom: boolean;
}

interface Edits {
  fields: Partial<ResumeFields>;
  activities?: Entry[];
  achievements?: Entry[];
  languages?: LanguageEntry[];
  skills: Record<string, Partial<Pick<ResumeSkill, "name" | "level" | "enabled">>>;
  added: Pick<ResumeSkill, "id" | "group">[];
  photo: string | null;
  showPhoto: boolean;
  showEmail: boolean;
  showPhone: boolean;
  includeProgress: boolean;
}

const NOTHING_TYPED: Edits = {
  fields: {},
  skills: {},
  added: [],
  photo: null,
  showPhoto: true,
  showEmail: true,
  showPhone: false,
  includeProgress: false,
};

const SOFT_SKILLS: SkillId[] = ["problem-solving", "communication"];

const toEntries = (text: string): Entry[] => toLines(text).map((title) => ({ title, detail: "" }));

/**
 * Everything on the resume. Only what the student changes is held, and only in this screen's
 * memory: it is never saved or sent (SPEC section 9).
 */
export function useResumeDraft() {
  const locale = useLocale();
  const hydrated = useHydrated();
  const { email: accountEmail, isLoading } = useSession();
  const nickname = useProfileStore((state) => state.nickname);
  const progress = useProgressionStore((state) => state.skills);
  const [edits, setEdits] = useState<Edits>(NOTHING_TYPED);

  // Next.js keeps this screen mounted but hidden after navigation. Typed details must not survive
  // that, so they are cleared as soon as the student leaves. The body class turns on the print
  // styles only while this screen is the one showing.
  useLayoutEffect(() => {
    document.body.classList.add("resume-open");
    return () => {
      document.body.classList.remove("resume-open");
      setEdits(NOTHING_TYPED);
    };
  }, []);

  const personaId = hydrated && !isLoading ? findPersona({ accountEmail, nickname }) : null;
  const persona = personaId ? RESUME_PERSONAS[personaId][locale] : null;
  const fields: ResumeFields = { ...(persona ?? EMPTY_RESUME), ...edits.fields };

  const earned: ResumeSkill[] = (Object.keys(progress) as SkillId[]).map((id) => {
    const competency = hydrated ? progress[id].competency : 0;
    return {
      id,
      name: shared[locale].skills[id],
      group: SOFT_SKILLS.includes(id) ? "soft" : "technical",
      level: toSkillLevel(competency),
      enabled: hydrated && progress[id].xp > 0,
      custom: false,
    };
  });
  const added: ResumeSkill[] = edits.added.map((skill) => ({
    ...skill,
    name: "",
    level: 1,
    enabled: true,
    custom: true,
  }));
  const skills = [...earned, ...added].map((skill) => ({ ...skill, ...edits.skills[skill.id] }));

  const patch = (change: Partial<Edits>) => setEdits((current) => ({ ...current, ...change }));

  return {
    fields,
    isSample: persona !== null,
    skills,
    activities: edits.activities ?? toEntries(fields.activities),
    achievements: edits.achievements ?? toEntries(fields.achievements),
    languages: edits.languages ?? toLines(fields.languages).map((name) => ({ name, level: 3 })),
    photo: edits.photo,
    showPhoto: edits.showPhoto,
    showEmail: edits.showEmail,
    showPhone: edits.showPhone,
    includeProgress: edits.includeProgress,
    patch,
    setField: (key: keyof ResumeFields, value: string) =>
      setEdits((current) => ({ ...current, fields: { ...current.fields, [key]: value } })),
    setSkill: (id: string, change: Edits["skills"][string]) =>
      setEdits((current) => ({
        ...current,
        skills: { ...current.skills, [id]: { ...current.skills[id], ...change } },
      })),
    addSkill: (group: SkillGroup) =>
      setEdits((current) => ({
        ...current,
        added: [...current.added, { id: `added-${current.added.length + 1}`, group }],
      })),
  };
}

export type ResumeDraft = ReturnType<typeof useResumeDraft>;
