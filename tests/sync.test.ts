import { describe, expect, it } from "vitest";
import { mergeProgress, type SavedProgress } from "@/features/progression/mergeProgress";

const skill = (xp: number, competency: number) => ({ xp, competency });
const progress = (over: Partial<SavedProgress>): SavedProgress => ({
  totalXp: 0,
  skills: {
    "html-css": skill(0, 0),
    javascript: skill(0, 0),
    "problem-solving": skill(0, 0),
    communication: skill(0, 0),
    accessibility: skill(0, 0),
  },
  completedQuests: [],
  completedActivityIds: [],
  missionsCompleted: 0,
  streakDays: 0,
  ...over,
});

describe("merging a device's progress with the same account's saved progress", () => {
  it("keeps work that has not reached the account yet", () => {
    const local = progress({ totalXp: 80, completedActivityIds: ["lesson-1", "quiz-1"] });
    const remote = progress({ totalXp: 30, completedActivityIds: ["lesson-1"] });

    const merged = mergeProgress(local, remote);

    expect(merged.totalXp).toBe(80);
    expect(merged.completedActivityIds).toEqual(["lesson-1", "quiz-1"]);
  });

  it("keeps work saved from another device", () => {
    const remote = progress({
      totalXp: 120,
      completedQuests: ["quest-btn-1"],
      skills: { ...progress({}).skills, communication: skill(40, 12) },
    });

    const merged = mergeProgress(progress({ totalXp: 30 }), remote);

    expect(merged.totalXp).toBe(120);
    expect(merged.completedQuests).toEqual(["quest-btn-1"]);
    expect(merged.skills.communication).toEqual(skill(40, 12));
  });
});
