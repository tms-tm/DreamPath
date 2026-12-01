import { describe, expect, it } from "vitest";
import { CAREERS } from "@/content/careers";
import { DREAMY_KB } from "@/content/dreamy-kb";
import { ONBOARDING_QUIZ } from "@/content/onboarding-quiz";
import { en } from "@/content/i18n/en";
import { ms } from "@/content/i18n/ms";
import {
  CareerSchema,
  DreamyKBSchema,
  OnboardingQuizSchema,
  QuizSchema,
  ScenarioSchema,
  StudyLessonSchema,
} from "@/content/schemas";

describe("content schemas & bilingual parity", () => {
  // Literal figures from the team's researched 2026-2027 Malaysian career dataset.
  const RESEARCHED = [
    ["semiconductor-engineer", 4500, [3500, 5500], [6500, 9500], [10500, 16000]],
    ["ai-data-scientist", 4800, [4000, 6000], [7000, 11000], [12000, 18000]],
    ["cybersecurity-analyst", 3800, [3000, 4000], [6000, 9000], [10000, 15000]],
    ["software-cloud-engineer", 4200, [3500, 5000], [6500, 10000], [11000, 16000]],
    ["healthcare-nursing", 2800, [2000, 3500], [4000, 6000], [6500, 9500]],
    ["islamic-fintech-specialist", 4000, [3200, 5000], [6500, 9500], [10000, 15000]],
    ["green-energy-engineer", 3800, [3000, 4500], [6500, 10000], [11000, 16000]],
    ["construction-project-manager", 3600, [2900, 4200], [6000, 9000], [9500, 14500]],
    ["data-analytics-bi", 3500, [2500, 4500], [5500, 8500], [9000, 13500]],
    ["supply-chain-logistics", 3300, [2500, 4000], [5200, 8000], [8500, 13000]],
  ] as const;

  it("lists the 10 researched careers with their researched salary figures", () => {
    expect(
      CAREERS.map((c) => [
        c.id,
        c.baseSalary,
        c.salaryRange.entry,
        c.salaryRange.mid,
        c.salaryRange.senior,
      ])
    ).toEqual(RESEARCHED);
  });

  it("validates every career with Zod, with 3 top skills and a cited salary per locale", () => {
    for (const career of CAREERS) {
      const parsed = CareerSchema.safeParse(career);
      expect(parsed.success, `Career ${career.id} failed schema validation`).toBe(true);

      for (const locale of ["en", "ms"] as const) {
        const text = career.i18n[locale];
        expect(text.topSkills, `${career.id} ${locale}`).toHaveLength(3);
        expect(text.salarySource, `${career.id} ${locale}`).toContain("2025–2026");
        // The displayed salary text must agree with the numeric entry band.
        for (const amount of career.salaryRange.entry) {
          expect(text.salaryRange, `${career.id} ${locale}`).toContain(
            `RM ${amount.toLocaleString("en-MY")}`
          );
        }
      }
    }
  });

  it.each(["marketDemand", "growthTrend", "topSkills", "degreePathway", "salarySource"])(
    "rejects a career whose ms block is missing %s",
    (field) => {
      const ms: Record<string, unknown> = { ...CAREERS[0].i18n.ms };
      delete ms[field];
      const broken = { ...CAREERS[0], i18n: { en: CAREERS[0].i18n.en, ms } };
      expect(CareerSchema.safeParse(broken).success).toBe(false);
    }
  );

  it("ensures en and ms UI dictionaries share identical key shapes", () => {
    const extractShape = (obj: Record<string, unknown>, prefix = ""): string[] =>
      Object.keys(obj)
        .sort()
        .flatMap((key) => {
          const val = obj[key];
          const path = prefix ? `${prefix}.${key}` : key;
          if (val && typeof val === "object" && !Array.isArray(val)) {
            return extractShape(val as Record<string, unknown>, path);
          }
          return [path];
        });

    expect(extractShape(en as unknown as Record<string, unknown>)).toEqual(
      extractShape(ms as unknown as Record<string, unknown>)
    );
  });

  it("rejects missing ms translations on CareerSchema", () => {
    const broken = {
      ...CAREERS[0],
      i18n: {
        en: CAREERS[0].i18n.en,
        ms: { ...CAREERS[0].i18n.ms, title: "" },
      },
    };
    const result = CareerSchema.safeParse(broken);
    expect(result.success).toBe(false);
  });

  it("rejects quizzes that do not have exactly 5 questions and validates valid quizzes", () => {
    const baseQuestion = {
      id: "q1",
      skillId: "javascript" as const,
      correctLabel: "A" as const,
      i18n: {
        en: {
          question: "Sample EN question?",
          options: [
            { label: "A" as const, text: "Yes", explanation: "Correct" },
            { label: "B" as const, text: "No", explanation: "Wrong" },
          ],
        },
        ms: {
          question: "Contoh soalan BM?",
          options: [
            { label: "A" as const, text: "Ya", explanation: "Betul" },
            { label: "B" as const, text: "Tidak", explanation: "Salah" },
          ],
        },
      },
    };

    const fourQuestions = {
      id: "quiz-invalid",
      careerId: "software-cloud-engineer",
      i18n: {
        en: { title: "Title", description: "Desc" },
        ms: { title: "Tajuk", description: "Huraian" },
      },
      questions: [baseQuestion, baseQuestion, baseQuestion, baseQuestion],
    };

    expect(QuizSchema.safeParse(fourQuestions).success).toBe(false);

    const fiveQuestions = {
      ...fourQuestions,
      id: "quiz-valid",
      questions: [
        baseQuestion,
        { ...baseQuestion, id: "q2" },
        { ...baseQuestion, id: "q3" },
        { ...baseQuestion, id: "q4" },
        { ...baseQuestion, id: "q5" },
      ],
    };

    expect(QuizSchema.safeParse(fiveQuestions).success).toBe(true);
  });

  it("validates StudyLessonSchema and ScenarioSchema enforce en and ms blocks", () => {
    const validStudy = {
      id: "study-test-1",
      careerId: "software-cloud-engineer",
      readMinutes: 4,
      xpReward: 30 as const,
      skillId: "html-css" as const,
      i18n: {
        en: {
          title: "Web Basics",
          sections: [{ heading: "Intro", body: ["Paragraph 1"] }],
        },
        ms: {
          title: "Asas Web",
          sections: [{ heading: "Pengenalan", body: ["Perenggan 1"] }],
        },
      },
    };
    expect(StudyLessonSchema.safeParse(validStudy).success).toBe(true);

    const missingMsScenario = {
      id: "scen-1",
      careerId: "software-cloud-engineer",
      startNodeId: "n1",
      i18n: {
        en: { title: "T", categoryBadge: "B", description: "D" },
      },
      nodes: [],
    };
    expect(ScenarioSchema.safeParse(missingMsScenario).success).toBe(false);
  });

  it("validates 8x4 onboarding quiz, bilingual parity, and 100% career matrix coverage", () => {
    const parsed = OnboardingQuizSchema.safeParse(ONBOARDING_QUIZ);
    expect(parsed.success).toBe(true);
    expect(ONBOARDING_QUIZ.questions).toHaveLength(8);
    for (const q of ONBOARDING_QUIZ.questions) {
      expect(q.options).toHaveLength(4);
    }

    expect(Object.keys(ONBOARDING_QUIZ.careerWeights).sort()).toEqual(
      CAREERS.map((c) => c.id).sort()
    );
  });

  it("validates DREAMY_KB covers every career with Estimated (MY) salary & bilingual routes", () => {
    const parsed = DreamyKBSchema.safeParse(DREAMY_KB);
    expect(
      parsed.success,
      `Dreamy KB failed schema validation: ${JSON.stringify(parsed.error)}`
    ).toBe(true);

    expect(Object.keys(DREAMY_KB)).toEqual(CAREERS.map((c) => c.id));

    for (const { id, salaryRange } of CAREERS) {
      const entry = DREAMY_KB[id];
      expect(entry, `Missing dreamy-kb entry for ${id}`).toBeDefined();
      expect(entry.estimatedBadge).toBe("Estimated (MY)");
      expect(entry.salaryRange).toEqual(salaryRange);
      expect(entry.i18n.en.salarySource).toBeTruthy();
      expect(entry.i18n.ms.salarySource).toBeTruthy();
      expect(entry.i18n.en.title).toBeTruthy();
      expect(entry.i18n.ms.title).toBeTruthy();
      expect(entry.routes.length).toBeGreaterThanOrEqual(1);

      for (const route of entry.routes) {
        expect(route.i18n.en.spmRequirements.length).toBeGreaterThanOrEqual(1);
        expect(route.i18n.ms.spmRequirements.length).toBeGreaterThanOrEqual(1);
        expect(route.i18n.en.preU.name).toBeTruthy();
        expect(route.i18n.ms.preU.name).toBeTruthy();
        expect(route.i18n.en.degree.name).toBeTruthy();
        expect(route.i18n.ms.degree.name).toBeTruthy();
      }
    }
  });
});
