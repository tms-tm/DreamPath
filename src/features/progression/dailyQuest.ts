export const DAILY_QUEST_ID = "quest-btn-1";

export type DailyQuestStatus = "locked" | "ready" | "claimed";

/**
 * The quest asks for one finished lesson, quiz, or scenario in the active career.
 * Its XP can be claimed once per quest id (SPEC 6.1).
 */
export function getDailyQuestStatus(input: {
  careerActivitiesCompleted: number;
  completedQuests: string[];
  completedActivityIds: string[];
}): DailyQuestStatus {
  const { careerActivitiesCompleted, completedQuests, completedActivityIds } = input;
  if (completedQuests.includes(DAILY_QUEST_ID) || completedActivityIds.includes(DAILY_QUEST_ID)) {
    return "claimed";
  }
  return careerActivitiesCompleted > 0 ? "ready" : "locked";
}
