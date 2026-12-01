import { describe, expect, it } from "vitest";
import { ONBOARDING_QUIZ } from "@/content/onboarding-quiz";
import { toAuthErrorCode } from "@/features/auth/authActions";
import { isQuizComplete, resolveAcademicProfile } from "@/features/onboarding/draftLogic";
import { useOnboardingDraft } from "@/features/onboarding/useOnboardingDraft";

const fullAnswers = Object.fromEntries(
  ONBOARDING_QUIZ.questions.map((question) => [question.id, question.options[0].id])
);

describe("isQuizComplete", () => {
  it("needs a valid answer for all 8 questions", () => {
    const [first, ...rest] = ONBOARDING_QUIZ.questions;
    const sevenAnswers = Object.fromEntries(rest.map((q) => [q.id, q.options[0].id]));

    expect(isQuizComplete(fullAnswers)).toBe(true);
    expect(isQuizComplete({})).toBe(false);
    expect(isQuizComplete(sevenAnswers)).toBe(false);
    expect(isQuizComplete({ ...fullAnswers, [first.id]: "not-an-option" })).toBe(false);
  });
});

describe("resolveAcademicProfile", () => {
  const saved = {
    educationLevel: "Form 3" as const,
    favouriteSubjects: ["Science", "Languages", "Unknown"],
  };

  it("uses the saved profile when the draft is empty", () => {
    for (const favouriteSubjects of [null, []]) {
      expect(resolveAcademicProfile({ educationLevel: null, favouriteSubjects }, saved)).toEqual({
        educationLevel: "Form 3",
        favouriteSubjects: ["Science", "Languages"],
      });
    }
  });

  it("prefers what was picked in this run", () => {
    const draft = {
      educationLevel: "Form 1" as const,
      favouriteSubjects: ["Mathematics" as const, "Art & Design" as const],
    };
    expect(resolveAcademicProfile(draft, saved)).toEqual(draft);
  });
});

describe("onboarding draft", () => {
  it("restarts the quiz at question 1 on retake", () => {
    const draft = useOnboardingDraft.getState();
    draft.setQuizAnswer("oq-1", "oq-1-a");
    draft.setQuizIndex(7);
    draft.setSelectedCareerId("ai-data-scientist");
    draft.resetQuizAnswers();

    expect(useOnboardingDraft.getState()).toMatchObject({
      quizAnswers: {},
      quizIndex: 0,
      selectedCareerId: null,
    });
  });
});

describe("toAuthErrorCode", () => {
  it("maps Supabase errors to our own codes", () => {
    expect(toAuthErrorCode({ code: "invalid_credentials" })).toBe("invalid_credentials");
    expect(toAuthErrorCode({ code: "user_already_exists" })).toBe("email_in_use");
    expect(toAuthErrorCode({ name: "AuthRetryableFetchError" })).toBe("network");
    expect(toAuthErrorCode({ code: "toString" })).toBe("unknown");
    expect(toAuthErrorCode(new Error("Database error saving new user"))).toBe("unknown");
  });
});
