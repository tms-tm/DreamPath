import { ONBOARDING_QUIZ, SUBJECT_OPTIONS } from "@/content/onboarding-quiz";
import type { SubjectId } from "@/content/schemas";

import type { FormLevel } from "@/content/formLevels";

export type { FormLevel };

export interface AcademicProfile {
  educationLevel: FormLevel;
  favouriteSubjects: SubjectId[];
}

/** True once every onboarding question has one of its own options selected. */
export function isQuizComplete(answers: Record<string, string>): boolean {
  return ONBOARDING_QUIZ.questions.every((question) =>
    question.options.some((option) => option.id === answers[question.id])
  );
}

function isSubjectId(value: string): value is SubjectId {
  return (SUBJECT_OPTIONS as readonly string[]).includes(value);
}

/**
 * The form level and subjects to use for matching and confirming: what was picked in this
 * onboarding run, otherwise what is saved in the student's profile (SPEC 6.3, retake and reload).
 */
export function resolveAcademicProfile(
  draft: { educationLevel: FormLevel | null; favouriteSubjects: SubjectId[] | null },
  saved: { educationLevel: FormLevel; favouriteSubjects: string[] }
): AcademicProfile {
  return {
    educationLevel: draft.educationLevel ?? saved.educationLevel,
    favouriteSubjects: draft.favouriteSubjects?.length
      ? draft.favouriteSubjects
      : saved.favouriteSubjects.filter(isSubjectId),
  };
}
