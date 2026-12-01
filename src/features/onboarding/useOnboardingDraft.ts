import { create } from "zustand";
import type { SubjectId } from "@/content/schemas";
import type { AcademicProfile, FormLevel } from "@/features/onboarding/draftLogic";

interface OnboardingDraftState {
  nickname: string;
  consentAcceptedAt: string | null;
  /** Null until picked in this run; useAcademicProfile then reads the saved profile. */
  educationLevel: FormLevel | null;
  favouriteSubjects: SubjectId[] | null;
  quizAnswers: Record<string, string>;
  /** Kept here, not in the screen, because Next.js keeps screens mounted after navigation. */
  quizIndex: number;
  selectedCareerId: string | null;

  setAuthDraft: (payload: { nickname: string; consentAcceptedAt: string | null }) => void;
  setAcademicProfile: (payload: Partial<AcademicProfile>) => void;
  setQuizAnswer: (questionId: string, optionId: string) => void;
  setQuizIndex: (index: number) => void;
  resetQuizAnswers: () => void;
  setSelectedCareerId: (careerId: string | null) => void;
  loadDemoStudent: () => void;
  resetDraft: () => void;
}

const EMPTY_DRAFT = {
  nickname: "",
  consentAcceptedAt: null,
  educationLevel: null,
  favouriteSubjects: null,
  quizAnswers: {},
  quizIndex: 0,
  selectedCareerId: null,
};

export const useOnboardingDraft = create<OnboardingDraftState>((set) => ({
  ...EMPTY_DRAFT,

  setAuthDraft: ({ nickname, consentAcceptedAt }) => set({ nickname, consentAcceptedAt }),

  setAcademicProfile: (payload) => set(payload),

  setQuizAnswer: (questionId, optionId) =>
    set((state) => ({
      quizAnswers: { ...state.quizAnswers, [questionId]: optionId },
    })),

  setQuizIndex: (quizIndex) => set({ quizIndex }),

  resetQuizAnswers: () => set({ quizAnswers: {}, quizIndex: 0, selectedCareerId: null }),

  setSelectedCareerId: (selectedCareerId) => set({ selectedCareerId }),

  loadDemoStudent: () =>
    set({
      ...EMPTY_DRAFT,
      nickname: "Demo Student",
      consentAcceptedAt: new Date().toISOString(),
      educationLevel: "Form 2",
      favouriteSubjects: ["Mathematics", "Computing & Tech"],
    }),

  resetDraft: () => set(EMPTY_DRAFT),
}));
