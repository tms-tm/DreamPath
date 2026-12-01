"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { CAREERS, getCareerById } from "@/content/careers";
import { copy } from "@/content/i18n/sections/onboarding";
import { copy as sharedCopy } from "@/content/i18n/sections/shared";
import { isQuizComplete } from "@/features/onboarding/draftLogic";
import { OnboardingShell } from "@/features/onboarding/OnboardingShell";
import { useAcademicProfile } from "@/features/onboarding/useAcademicProfile";
import { useOnboardingDraft } from "@/features/onboarding/useOnboardingDraft";
import { useProgressionStore } from "@/features/progression/useProgressionStore";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useLocale } from "@/lib/useLocale";

export function ConfirmView() {
  const router = useRouter();
  const locale = useLocale();
  const t = copy[locale].confirm;
  const shared = sharedCopy[locale];
  const { quizAnswers, selectedCareerId, resetDraft } = useOnboardingDraft();
  const { educationLevel, favouriteSubjects } = useAcademicProfile();
  // Reached through "Skip to Dashboard" there are no results to go back to.
  const hasResults = isQuizComplete(quizAnswers);
  const { setActiveCareer: setProgressionCareer } = useProgressionStore();
  const { activeCareerId, setActiveCareer, setAcademicProfile, setIsOnboarded } = useProfileStore();

  const chosenCareer = getCareerById(selectedCareerId ?? activeCareerId) ?? CAREERS[0];

  const career = chosenCareer.i18n[locale];

  const handleLaunchDashboard = () => {
    setIsOnboarded(true);
    setAcademicProfile(educationLevel, favouriteSubjects);
    setActiveCareer(chosenCareer.id);
    setProgressionCareer(chosenCareer.id);
    // The choices are saved in the profile now, so later visits start from there.
    resetDraft();
    router.push("/");
  };

  return (
    <OnboardingShell step={6} title={t.title} subtitle={t.subtitle}>
      <Card variant="elevated" className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="sky">{shared.formLevels[educationLevel]}</Badge>
            {favouriteSubjects.map((subj) => (
              <Badge key={subj} variant="sage">
                {shared.subjects[subj]}
              </Badge>
            ))}
          </div>

          <div className="p-5 rounded-2xl bg-surface-container-low border border-hairline space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{t.selectedTrack}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-on-surface break-words">
              {career.title}
            </h2>
            <p className="text-sm text-on-surface-variant">{career.description}</p>
            <p className="text-xs font-semibold text-secondary">
              {shared.estimatedMy}: {career.salaryRange}
            </p>
            <p className="text-[11px] text-outline">
              {shared.source}: {career.salarySource}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <Button
            variant="secondary"
            onClick={() => router.push(hasResults ? "/onboarding/results" : "/onboarding/invite")}
            className="w-full sm:w-auto"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{hasResults ? t.goBackChange : t.back}</span>
          </Button>
          <Button onClick={handleLaunchDashboard} className="w-full sm:w-auto">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{t.launch}</span>
          </Button>
        </div>
      </Card>
    </OnboardingShell>
  );
}
