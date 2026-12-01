import type { SkillProgress } from "@/features/progression/math";
import type { SkillId } from "@/types/career";

export interface SavedProgress {
  totalXp: number;
  skills: Record<SkillId, SkillProgress>;
  completedQuests: string[];
  completedActivityIds: string[];
  missionsCompleted: number;
  streakDays: number;
}

const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];

/**
 * Combines this device's progress with the same account's saved progress. Progress only ever grows,
 * so taking the larger value and every completed id keeps work that has not reached the cloud yet.
 */
export function mergeProgress(local: SavedProgress, remote: SavedProgress): SavedProgress {
  const skills = Object.fromEntries(
    (Object.keys(local.skills) as SkillId[]).map((id) => [
      id,
      {
        xp: Math.max(local.skills[id].xp, remote.skills[id]?.xp ?? 0),
        competency: Math.max(local.skills[id].competency, remote.skills[id]?.competency ?? 0),
      },
    ])
  ) as Record<SkillId, SkillProgress>;

  return {
    totalXp: Math.max(local.totalXp, remote.totalXp),
    skills,
    completedQuests: union(remote.completedQuests, local.completedQuests),
    completedActivityIds: union(remote.completedActivityIds, local.completedActivityIds),
    missionsCompleted: Math.max(local.missionsCompleted, remote.missionsCompleted),
    streakDays: Math.max(local.streakDays, remote.streakDays),
  };
}
