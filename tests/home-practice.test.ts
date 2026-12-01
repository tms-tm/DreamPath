import { describe, expect, it } from "vitest";
import { CAREERS } from "@/content/careers";
import { selectActivity } from "@/features/practice/logic";
import { activityHref, getCareerProgress } from "@/features/progression/careerProgress";
import { DAILY_QUEST_ID, getDailyQuestStatus } from "@/features/progression/dailyQuest";
import { getLevelProgress } from "@/features/progression/levelProgress";
import { parseLangOverride, withLang } from "@/features/progression/screenLocale";

describe("level progress", () => {
  it("measures XP inside the current level only", () => {
    expect(getLevelProgress(0)).toEqual({
      level: 1,
      xpIntoLevel: 0,
      xpToNextLevel: 300,
      percent: 0,
    });
    expect(getLevelProgress(450)).toEqual({
      level: 2,
      xpIntoLevel: 150,
      xpToNextLevel: 150,
      percent: 50,
    });
    expect(getLevelProgress(299).percent).toBe(99);
  });
});

describe("career progress", () => {
  it.each(CAREERS.map((career) => career.id))("%s starts with a lesson", (careerId) => {
    const progress = getCareerProgress(careerId, []);
    expect(progress.completed).toBe(0);
    expect(progress.total).toBeGreaterThanOrEqual(3);
    expect(progress.next?.kind).toBe("study");
  });

  it("counts only the active career and moves on through the core loop", () => {
    const lessonIds: string[] = [];
    let progress = getCareerProgress("healthcare-nursing", lessonIds);
    while (progress.kinds.study.next) {
      lessonIds.push(progress.kinds.study.next.id);
      progress = getCareerProgress("healthcare-nursing", lessonIds);
    }
    const otherCareerId = getCareerProgress("software-cloud-engineer", []).next!.activity.id;

    const after = getCareerProgress("healthcare-nursing", [
      ...lessonIds,
      otherCareerId,
      DAILY_QUEST_ID,
    ]);
    expect(after.completed).toBe(lessonIds.length);
    expect(after.next?.kind).toBe("quiz");
  });

  it("links to a specific activity", () => {
    expect(activityHref("scenario", "nurse-case-1")).toBe("/simulation?id=nurse-case-1");
    expect(activityHref("study")).toBe("/modes/study");
  });
});

describe("daily quest", () => {
  const base = { completedQuests: [], completedActivityIds: [] };

  it("cannot be claimed before a real activity is finished", () => {
    expect(getDailyQuestStatus({ ...base, careerActivitiesCompleted: 0 })).toBe("locked");
    expect(getDailyQuestStatus({ ...base, careerActivitiesCompleted: 1 })).toBe("ready");
  });

  it("stays claimed once its XP was awarded", () => {
    expect(
      getDailyQuestStatus({
        ...base,
        completedQuests: [DAILY_QUEST_ID],
        careerActivitiesCompleted: 0,
      })
    ).toBe("claimed");
    expect(
      getDailyQuestStatus({
        ...base,
        completedActivityIds: [DAILY_QUEST_ID],
        careerActivitiesCompleted: 2,
      })
    ).toBe("claimed");
  });
});

describe("activity selection", () => {
  const activities = [{ id: "a" }, { id: "b" }];

  it("falls back to the first activity for an id from another career", () => {
    expect(selectActivity(activities, "b")?.id).toBe("b");
    expect(selectActivity(activities, "old-career-activity")?.id).toBe("a");
    expect(selectActivity(activities, null)?.id).toBe("a");
    expect(selectActivity([], "a")).toBeUndefined();
  });
});

describe("language override", () => {
  it("accepts only supported languages and keeps them on links", () => {
    expect(parseLangOverride("ms")).toBe("ms");
    expect(parseLangOverride("fr")).toBeNull();
    expect(withLang("/modes", null)).toBe("/modes");
    expect(withLang("/modes", "ms")).toBe("/modes?lang=ms");
    expect(withLang("/modes/quiz?id=q", "en")).toBe("/modes/quiz?id=q&lang=en");
  });
});
