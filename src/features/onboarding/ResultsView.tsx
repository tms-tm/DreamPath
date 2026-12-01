"use client";

import React, { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, RotateCcw, Sparkles, Wallet } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { copy } from "@/content/i18n/sections/onboarding";
import { copy as sharedCopy } from "@/content/i18n/sections/shared";
import { computeTraitScoresFromAnswers, matchCareers } from "@/lib/career-matching";
import { isQuizComplete } from "@/features/onboarding/draftLogic";
import { OnboardingShell } from "@/features/onboarding/OnboardingShell";
import { useAcademicProfile } from "@/features/onboarding/useAcademicProfile";
import { useOnboardingDraft } from "@/features/onboarding/useOnboardingDraft";
import { useLocale } from "@/lib/useLocale";

export function ResultsView() {
  const router = useRouter();
  const locale = useLocale();
  const t = copy[locale].results;
  const shared = sharedCopy[locale];
  const { quizAnswers, resetQuizAnswers, setSelectedCareerId } = useOnboardingDraft();
  const { favouriteSubjects } = useAcademicProfile();
  const complete = isQuizComplete(quizAnswers);

  // Answers live in memory only, so a reload lands here without them. Checked when the screen is
  // shown (not on every change), so it does not compete with the "Retake" navigation.
  useEffect(() => {
    if (!isQuizComplete(useOnboardingDraft.getState().quizAnswers)) {
      router.replace("/onboarding/quiz");
    }
  }, [router]);

  const top3 = useMemo(() => {
    const userTraits = computeTraitScoresFromAnswers(quizAnswers);
    return matchCareers({
      selectedSubjects: favouriteSubjects,
      userTraits,
    });
  }, [favouriteSubjects, quizAnswers]);

  const handleChoose = (careerId: string) => {
    setSelectedCareerId(careerId);
    router.push("/onboarding/confirm");
  };

  const handleRetake = () => {
    resetQuizAnswers();
    router.push("/onboarding/quiz");
  };

  if (!complete) {
    return (
      <OnboardingShell step={5} title={t.title}>
        <p role="status" className="text-sm text-on-surface-variant">
          {t.needQuiz}
        </p>
      </OnboardingShell>
    );
  }

  return (
    <OnboardingShell step={5} title={t.title} subtitle={t.subtitle}>
      <div className="space-y-4">
        {top3.map((item, idx) => {
          const rankLabel = idx === 0 ? t.bestMatch : t.otherMatch(idx + 1);
          const career = item.career.i18n[locale];
          return (
            <Card
              key={item.career.id}
              variant={idx === 0 ? "elevated" : "default"}
              className="space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant={idx === 0 ? "sky" : "neutral"}>
                    {idx === 0 && <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{rankLabel}</span>
                  </Badge>
                  <Badge variant="sage">{t.matchPercent(item.matchPercent)}</Badge>
                </div>

                <span className="text-xs font-bold text-secondary flex items-center gap-1.5">
                  <Wallet className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {shared.estimatedMy}: {career.salaryRange}
                  </span>
                </span>
              </div>

              <div className="space-y-1">
                <h2 className="text-xl font-bold text-on-surface break-words">{career.title}</h2>
                <p className="text-sm text-on-surface-variant">{item.reasons[locale]}</p>
                <p className="text-[11px] text-outline">
                  {shared.source}: {career.salarySource}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {career.topSkills.map((skill) => (
                  <Badge key={skill} variant="neutral" className="leading-snug">
                    {skill}
                  </Badge>
                ))}
              </div>

              <div className="pt-2 flex justify-end">
                <Button
                  variant={idx === 0 ? "primary" : "secondary"}
                  onClick={() => handleChoose(item.career.id)}
                >
                  <span>{t.choose}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </Card>
          );
        })}

        <div className="flex justify-start pt-2">
          <Button variant="ghost" onClick={handleRetake}>
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{t.retake}</span>
          </Button>
        </div>
      </div>
    </OnboardingShell>
  );
}
