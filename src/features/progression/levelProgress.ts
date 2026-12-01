import { computeLevel, XP_PER_LEVEL } from "@/features/progression/math";

export interface LevelProgress {
  level: number;
  xpIntoLevel: number;
  xpToNextLevel: number;
  percent: number;
}

/** How far a student is through their current level (SPEC 6.1). */
export function getLevelProgress(totalXp: number): LevelProgress {
  const safeXp = Math.max(0, totalXp);
  const xpIntoLevel = safeXp % XP_PER_LEVEL;
  return {
    level: computeLevel(safeXp),
    xpIntoLevel,
    xpToNextLevel: XP_PER_LEVEL - xpIntoLevel,
    percent: Math.floor((xpIntoLevel / XP_PER_LEVEL) * 100),
  };
}
