import { useState } from "react";
import { useRouter } from "next/navigation";
import type { OnboardingErrorCode } from "@/content/i18n/sections/onboarding";
import { signInDemoStudent } from "@/features/auth/authActions";
import { resetStudentStores } from "@/features/onboarding/resetStudentStores";
import { useOnboardingDraft } from "@/features/onboarding/useOnboardingDraft";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useProgressionStore } from "@/features/progression/useProgressionStore";

/** The "Demo Student" button, shared by the landing page and the first onboarding step. */
export function useDemoEntry() {
  const router = useRouter();
  const loadDemoStudent = useOnboardingDraft((state) => state.loadDemoStudent);
  const updateProfile = useProfileStore((state) => state.updateProfile);
  const updateProgressionProfile = useProgressionStore((state) => state.updateProfile);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<OnboardingErrorCode | null>(null);

  const startDemo = async () => {
    setSubmitting(true);
    setError(null);
    const result = await signInDemoStudent();
    setSubmitting(false);

    if (!result.ok) {
      setError(result.errorCode ?? "unknown");
      return;
    }

    // Without an account the browser may still hold the previous student's progress.
    if (!result.usedSupabase) resetStudentStores();
    loadDemoStudent();
    updateProfile({
      nickname: "Demo Student",
      avatarChar: "D",
      educationLevel: "Form 2",
      favouriteSubjects: ["Mathematics", "Computing & Tech"],
      leaderboardOptIn: false,
    });
    if (!result.usedSupabase) {
      updateProgressionProfile({
        name: "Demo Student",
        handle: "@demostudent",
        avatarChar: "D",
      });
    }
    router.push("/onboarding/invite");
  };

  return { startDemo, submitting, error, setError };
}
