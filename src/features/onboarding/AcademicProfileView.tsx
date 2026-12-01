"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { copy } from "@/content/i18n/sections/onboarding";
import { copy as sharedCopy } from "@/content/i18n/sections/shared";
import { SUBJECT_OPTIONS } from "@/content/onboarding-quiz";
import type { SubjectId } from "@/content/schemas";
import type { FormLevel } from "@/features/onboarding/draftLogic";
import { OnboardingShell } from "@/features/onboarding/OnboardingShell";
import { useAcademicProfile } from "@/features/onboarding/useAcademicProfile";
import { useOnboardingDraft } from "@/features/onboarding/useOnboardingDraft";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useLocale } from "@/lib/useLocale";

const FORM_LEVELS: FormLevel[] = ["Form 1", "Form 2", "Form 3"];

export function AcademicProfileView() {
  const router = useRouter();
  const locale = useLocale();
  const t = copy[locale].profile;
  const shared = sharedCopy[locale];
  const { favouriteSubjects: draftSubjects, setAcademicProfile } = useOnboardingDraft();
  const isOnboarded = useProfileStore((state) => state.isOnboarded);
  const resolved = useAcademicProfile();
  const { educationLevel } = resolved;
  // A new student starts with nothing ticked; a returning one sees their saved subjects.
  const favouriteSubjects = draftSubjects ?? (isOnboarded ? resolved.favouriteSubjects : []);

  const toggleSubject = (subject: SubjectId) => {
    const exists = favouriteSubjects.includes(subject);
    if (exists) {
      setAcademicProfile({
        favouriteSubjects: favouriteSubjects.filter((s) => s !== subject),
      });
      return;
    }
    if (favouriteSubjects.length >= 3) return;
    setAcademicProfile({ favouriteSubjects: [...favouriteSubjects, subject] });
  };

  const canContinue = favouriteSubjects.length >= 2 && favouriteSubjects.length <= 3;

  return (
    <OnboardingShell step={2} title={t.title} subtitle={t.subtitle}>
      <Card className="space-y-6">
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-on-surface">{t.formLevelHeading}</h2>
          <div className="grid grid-cols-3 gap-3">
            {FORM_LEVELS.map((level) => {
              const isSelected = educationLevel === level;
              return (
                <button
                  key={level}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setAcademicProfile({ educationLevel: level })}
                  className={`px-1 py-3.5 sm:px-3.5 rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "border-primary bg-primary-container text-on-primary-fixed shadow-soft"
                      : "border-hairline bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
                  }`}
                >
                  {shared.formLevels[level]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-on-surface">{t.subjectsHeading}</h2>
            <Badge variant={canContinue ? "sage" : "neutral"}>
              {t.selectedCount(favouriteSubjects.length, 3)}
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SUBJECT_OPTIONS.map((subject) => {
              const isSelected = favouriteSubjects.includes(subject);
              const isDisabled = !isSelected && favouriteSubjects.length >= 3;
              return (
                <button
                  key={subject}
                  type="button"
                  disabled={isDisabled}
                  aria-pressed={isSelected}
                  onClick={() => toggleSubject(subject)}
                  className={`p-3.5 rounded-xl border text-left text-sm font-semibold transition-all flex items-center justify-between cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                    isSelected
                      ? "border-secondary bg-secondary-container text-on-secondary-fixed shadow-soft"
                      : "border-hairline bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
                  }`}
                >
                  <span>{shared.subjects[subject]}</span>
                  {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Button variant="secondary" onClick={() => router.push("/onboarding")}>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.back}</span>
          </Button>
          <Button disabled={!canContinue} onClick={() => router.push("/onboarding/invite")}>
            <span>{t.continue}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>
      </Card>
    </OnboardingShell>
  );
}
