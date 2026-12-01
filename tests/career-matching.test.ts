import { describe, expect, it } from "vitest";
import { CAREERS } from "@/content/careers";
import { ONBOARDING_QUIZ, SUBJECT_OPTIONS } from "@/content/onboarding-quiz";
import type { SubjectId } from "@/content/schemas";
import {
  computeTraitScoresFromAnswers,
  matchCareers,
  type TraitScores,
} from "@/lib/career-matching";

/** One letter (a-d) per quiz question, in order. */
function answersFrom(letters: string): Record<string, string> {
  return Object.fromEntries(
    ONBOARDING_QUIZ.questions.map((q, i) => [q.id, `${q.id}-${letters[i]}`])
  );
}

/** Every distinct trait score a student can actually get from the 8 questions. */
function achievableTraitScores(): TraitScores[] {
  let scores: TraitScores[] = [{ AN: 0, CR: 0, SO: 0, BU: 0, EN: 0 }];
  for (const question of ONBOARDING_QUIZ.questions) {
    const next = new Map<string, TraitScores>();
    for (const base of scores) {
      for (const option of question.options) {
        const total = { ...base };
        total[option.primaryTrait] += 2;
        total[option.secondaryTrait] += 1;
        next.set(`${total.AN},${total.CR},${total.SO},${total.BU},${total.EN}`, total);
      }
    }
    scores = [...next.values()];
  }
  return scores;
}

/** All 2- and 3-subject selections the academic profile step allows. */
function subjectSelections(): SubjectId[][] {
  const s = SUBJECT_OPTIONS;
  const picks: SubjectId[][] = [];
  for (let a = 0; a < s.length; a++) {
    for (let b = a + 1; b < s.length; b++) {
      picks.push([s[a], s[b]]);
      for (let c = b + 1; c < s.length; c++) picks.push([s[a], s[b], s[c]]);
    }
  }
  return picks;
}

describe("career matching engine", () => {
  it("tallies +2 primary and +1 secondary traits deterministically", () => {
    const answers = Object.fromEntries(
      ONBOARDING_QUIZ.questions.map((q) => [q.id, q.options[0].id])
    );
    const run1 = computeTraitScoresFromAnswers(answers);
    const run2 = computeTraitScoresFromAnswers(answers);
    expect(run1).toEqual(run2);
    expect(Object.values(run1).reduce((a, b) => a + b, 0)).toBe(24); // 8 * (2 + 1)
  });

  // Expected percentages are hand-computed in SPEC.md Section 6.3.
  it("matches SPEC.md Section 6.3 worked example scores", () => {
    const results = matchCareers({
      selectedSubjects: ["Mathematics", "Computing & Tech"],
      userTraits: { AN: 10, CR: 3, SO: 2, BU: 6, EN: 3 },
    });

    expect(results.map((r) => [r.career.id, r.matchPercent])).toEqual([
      ["cybersecurity-analyst", 94],
      ["ai-data-scientist", 93],
      ["semiconductor-engineer", 90],
    ]);
  });

  it("enforces strict descending #1 > #2 > #3 ordering on ties, in catalog order", () => {
    const results = matchCareers({
      selectedSubjects: [],
      userTraits: { AN: 5, CR: 5, SO: 5, BU: 5, EN: 5 },
      weightsOverride: {
        "semiconductor-engineer": { subjectWeights: {}, traitWeights: { AN: 2 } },
        "ai-data-scientist": { subjectWeights: {}, traitWeights: { AN: 2 } },
        "cybersecurity-analyst": { subjectWeights: {}, traitWeights: { AN: 2 } },
        "software-cloud-engineer": { subjectWeights: {}, traitWeights: { AN: 1 } },
        "healthcare-nursing": { subjectWeights: {}, traitWeights: { AN: 1 } },
      },
    });

    expect(results.map((r) => r.career.id)).toEqual([
      "semiconductor-engineer",
      "ai-data-scientist",
      "cybersecurity-analyst",
    ]);
    expect(results[0].matchPercent).toBeGreaterThan(results[1].matchPercent);
    expect(results[1].matchPercent).toBeGreaterThan(results[2].matchPercent);
  });

  // Student personas written from the dataset's skills and degree pathways.
  it.each<[string, SubjectId[], string]>([
    ["semiconductor-engineer", ["Science", "Mathematics"], "aaaaaaaa"],
    ["ai-data-scientist", ["Mathematics", "Computing & Tech"], "dacaabaa"],
    ["cybersecurity-analyst", ["Computing & Tech", "Languages"], "dacaaaaa"],
    ["software-cloud-engineer", ["Computing & Tech", "Mathematics"], "acacaada"],
    ["healthcare-nursing", ["Science", "Languages"], "cbdbbdcb"],
    ["islamic-fintech-specialist", ["Business & Economics", "Mathematics"], "ddcdcbac"],
    ["green-energy-engineer", ["Science", "Business & Economics"], "bcbddabd"],
    ["construction-project-manager", ["Mathematics", "Art & Design"], "adadaada"],
    ["data-analytics-bi", ["Mathematics", "Business & Economics"], "dbcbabac"],
    ["supply-chain-logistics", ["Business & Economics", "Languages"], "cdbdcddc"],
  ])("puts %s in the top 3 for a matching student", (careerId, subjects, letters) => {
    const results = matchCareers({
      selectedSubjects: subjects,
      userTraits: computeTraitScoresFromAnswers(answersFrom(letters)),
    });

    expect(results.map((r) => r.career.id)).toContain(careerId);
  });

  it("lets every career be the #1 match for some achievable quiz outcome", () => {
    const winners = new Set<string>();
    const traitScores = achievableTraitScores();
    for (const subjects of subjectSelections()) {
      for (const userTraits of traitScores) {
        winners.add(matchCareers({ selectedSubjects: subjects, userTraits })[0].career.id);
      }
    }

    expect([...winners].sort()).toEqual(CAREERS.map((c) => c.id).sort());
  }, 30_000);

  it("generates non-empty bilingual EN and BM match reasons", () => {
    const results = matchCareers({
      selectedSubjects: ["Science", "Mathematics"],
      userTraits: { AN: 6, CR: 2, SO: 10, BU: 2, EN: 4 },
    });

    for (const item of results) {
      expect(item.reasons.en.length).toBeGreaterThan(10);
      expect(item.reasons.ms.length).toBeGreaterThan(10);
      expect(item.reasons.en).not.toContain("{");
      expect(item.reasons.ms).not.toContain("{");
    }
  });
});
