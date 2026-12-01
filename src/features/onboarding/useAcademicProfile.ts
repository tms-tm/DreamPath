import { useMemo } from "react";
import { type AcademicProfile, resolveAcademicProfile } from "@/features/onboarding/draftLogic";
import { useOnboardingDraft } from "@/features/onboarding/useOnboardingDraft";
import { useProfileStore } from "@/features/profile/useProfileStore";

/** This run's form level and subjects, falling back to the saved profile. */
export function useAcademicProfile(): AcademicProfile {
  const draftLevel = useOnboardingDraft((state) => state.educationLevel);
  const draftSubjects = useOnboardingDraft((state) => state.favouriteSubjects);
  const savedLevel = useProfileStore((state) => state.educationLevel);
  const savedSubjects = useProfileStore((state) => state.favouriteSubjects);

  return useMemo(
    () =>
      resolveAcademicProfile(
        { educationLevel: draftLevel, favouriteSubjects: draftSubjects },
        { educationLevel: savedLevel, favouriteSubjects: savedSubjects }
      ),
    [draftLevel, draftSubjects, savedLevel, savedSubjects]
  );
}
