"use client";

import React, { useLayoutEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, Printer, RotateCcw } from "lucide-react";
import { Button, Card, PageHeader } from "@/components/ui";
import { CAREERS, getCareerById } from "@/content/careers";
import { copy } from "@/content/i18n/sections/resume";
import { copy as shared } from "@/content/i18n/sections/shared";
import { getQuizzesByCareer } from "@/content/quizzes";
import { RESUME_PERSONAS, type ResumeFields } from "@/content/resume-personas";
import { getScenariosByCareer } from "@/content/scenarios";
import { getStudiesByCareer } from "@/content/studies";
import { useSession } from "@/features/auth/useSession";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useProgressionStore } from "@/features/progression/useProgressionStore";
import { EMPTY_RESUME, findPersona } from "@/features/resume/model";
import { ResumePreview } from "@/features/resume/ResumePreview";
import { useHydrated } from "@/lib/useHydrated";
import { useLocale } from "@/lib/useLocale";
import type { SkillId } from "@/types/career";

const LONG_FIELDS: (keyof ResumeFields)[] = ["summary", "achievements", "activities", "languages"];

const INPUT_CLASS =
  "w-full rounded-xl border border-hairline bg-surface-container-lowest px-3 py-2 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none";

export function ResumeBuilderView() {
  const locale = useLocale();
  const text = copy[locale];
  const labels = shared[locale];
  const hydrated = useHydrated();
  const { email: accountEmail, isLoading } = useSession();
  const nickname = useProfileStore((state) => state.nickname);
  const careerId = useProfileStore((state) => state.activeCareerId);
  const { skills, totalXp, completedActivityIds } = useProgressionStore();

  // Only what the student changed. Everything else comes from the sample persona or is empty.
  const [edits, setEdits] = useState<Partial<ResumeFields>>({});
  const [hiddenSkills, setHiddenSkills] = useState<SkillId[]>([]);
  const [includeProgress, setIncludeProgress] = useState(true);

  // Next.js keeps this screen mounted but hidden after navigation. Typed details must not survive
  // that, so they are cleared as soon as the student leaves (SPEC section 9). The body class turns
  // on the print styles only while this screen is the one showing.
  useLayoutEffect(() => {
    document.body.classList.add("resume-open");
    return () => {
      document.body.classList.remove("resume-open");
      setEdits({});
      setHiddenSkills([]);
      setIncludeProgress(true);
    };
  }, []);

  const persona = hydrated && !isLoading ? findPersona({ accountEmail, nickname }) : null;
  const fields: ResumeFields = {
    ...(persona ? RESUME_PERSONAS[persona][locale] : EMPTY_RESUME),
    ...edits,
  };

  const career = (hydrated ? getCareerById(careerId) : undefined) ?? CAREERS[0];
  const earnedSkills = hydrated
    ? (Object.keys(skills) as SkillId[]).filter((id) => skills[id].xp > 0)
    : [];
  const shownSkills = earnedSkills
    .filter((id) => !hiddenSkills.includes(id))
    .map((id) => labels.skills[id]);

  const countDone = (activities: { id: string }[]) =>
    activities.filter((activity) => completedActivityIds.includes(activity.id)).length;
  const progressLine = hydrated
    ? text.progressLine(
        countDone(CAREERS.flatMap((c) => getStudiesByCareer(c.id))),
        countDone(CAREERS.flatMap((c) => getQuizzesByCareer(c.id))),
        countDone(CAREERS.flatMap((c) => getScenariosByCareer(c.id))),
        totalXp
      )
    : "";

  const toggleSkill = (id: SkillId) =>
    setHiddenSkills((current) =>
      current.includes(id) ? current.filter((skill) => skill !== id) : [...current, id]
    );

  return (
    <div className="max-w-7xl w-full mx-auto space-y-6 pb-24 animate-fade-in">
      <div className="space-y-4 print:hidden">
        <Link
          href="/profile"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant hover:text-on-surface"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{text.back}</span>
        </Link>
        <PageHeader
          title={text.title}
          subtitle={text.subtitle}
          action={
            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setEdits({});
                  setHiddenSkills([]);
                  setIncludeProgress(true);
                }}
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{text.reset}</span>
              </Button>
              <Button size="sm" onClick={() => window.print()}>
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>{text.print}</span>
              </Button>
            </div>
          }
        />
        <Card variant="muted" padding="sm" className="flex items-start gap-2.5">
          <Lock className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1 text-xs text-on-surface-variant">
            <p>{text.privacy}</p>
            {persona && <p className="font-semibold text-on-surface">{text.sampleNotice}</p>}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <div className="space-y-4 print:hidden">
          <Card className="space-y-3">
            <h2 className="text-base font-bold text-on-surface">{text.detailsTitle}</h2>
            {(Object.keys(EMPTY_RESUME) as (keyof ResumeFields)[]).map((key) => {
              const props = {
                id: `resume-${key}`,
                value: fields[key],
                placeholder: text.fields[key].placeholder,
                autoComplete: "off",
                className: INPUT_CLASS,
                onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                  setEdits((current) => ({ ...current, [key]: event.target.value })),
              };
              return (
                <div key={key} className="space-y-1">
                  <label htmlFor={props.id} className="text-xs font-bold text-on-surface">
                    {text.fields[key].label}
                  </label>
                  {LONG_FIELDS.includes(key) ? (
                    <textarea rows={3} {...props} />
                  ) : (
                    <input type="text" {...props} />
                  )}
                </div>
              );
            })}
          </Card>

          <Card className="space-y-3">
            <h2 className="text-base font-bold text-on-surface">{text.skillsTitle}</h2>
            {earnedSkills.length === 0 ? (
              <p className="text-xs text-on-surface-variant">{text.skillsHint}</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {earnedSkills.map((id) => (
                  <Button
                    key={id}
                    size="sm"
                    variant={hiddenSkills.includes(id) ? "secondary" : "primary"}
                    aria-pressed={!hiddenSkills.includes(id)}
                    onClick={() => toggleSkill(id)}
                  >
                    {labels.skills[id]}
                  </Button>
                ))}
              </div>
            )}
            <label className="flex items-center gap-2 text-xs font-semibold text-on-surface cursor-pointer">
              <input
                type="checkbox"
                checked={includeProgress}
                onChange={(event) => setIncludeProgress(event.target.checked)}
                className="h-4 w-4 accent-primary"
              />
              <span>{text.includeProgress}</span>
            </label>
          </Card>
        </div>

        <section aria-label={text.previewTitle} className="lg:sticky lg:top-20">
          <ResumePreview
            fields={fields}
            careerTitle={career.i18n[locale].title}
            skills={shownSkills}
            progressLine={includeProgress ? progressLine : ""}
            text={text}
          />
        </section>
      </div>
    </div>
  );
}
