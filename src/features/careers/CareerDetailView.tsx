"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Check,
  GraduationCap,
  HelpCircle,
  Play,
  School,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { getCareerById, resolveCareerId } from "@/content/careers";
import { copy as careersCopy } from "@/content/i18n/sections/careers";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useProgressionStore } from "@/features/progression/useProgressionStore";
import { getDictionary } from "@/lib/i18n";
import { useHydrated } from "@/lib/useHydrated";
import { useLocale } from "@/lib/useLocale";

/** Shows saved browser data, so it renders after hydration to match the server. */
export function CareerDetailView({ careerId }: { careerId: string }) {
  return useHydrated() ? <CareerDetailContent careerId={careerId} /> : null;
}

function CareerDetailContent({ careerId }: { careerId: string }) {
  const locale = useLocale();
  const dict = getDictionary(locale);
  const t = careersCopy[locale];
  const career = getCareerById(careerId);
  const activeCareerId = useProfileStore((state) => state.activeCareerId);
  const setProfileCareer = useProfileStore((state) => state.setActiveCareer);
  const setProgressionCareer = useProgressionStore((state) => state.setActiveCareer);

  const back = (
    <Link
      href="/paths"
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-on-surface-variant hover:text-on-surface"
    >
      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
      <span>{t.backToCareers}</span>
    </Link>
  );

  if (!career) {
    return (
      <div className="max-w-4xl mx-auto w-full space-y-6">
        {back}
        <Card className="text-center py-10 text-sm text-on-surface-variant">{t.notFound}</Card>
      </div>
    );
  }

  const info = career.i18n[locale];
  const isActive = resolveCareerId(activeCareerId) === career.id;
  const choose = () => {
    setProfileCareer(career.id);
    setProgressionCareer(career.id);
  };

  const bands = [
    { label: dict.careers.entryLevel, range: career.salaryRange.entry },
    { label: dict.careers.midLevel, range: career.salaryRange.mid },
    { label: dict.careers.seniorLevel, range: career.salaryRange.senior },
  ];
  const top = career.salaryRange.senior[1];
  const rm = (n: number) => `RM ${n.toLocaleString("en-MY")}`;

  const steps = [
    { Icon: BookOpen, title: t.steps.spm, items: info.spmSubjects },
    { Icon: School, title: t.steps.preU, items: info.preUPaths },
    { Icon: GraduationCap, title: t.steps.degree, text: info.degreePathway },
    { Icon: Sparkles, title: t.steps.universities, items: info.uniExamples },
  ];

  return (
    <div className="max-w-4xl mx-auto w-full space-y-6 animate-fade-in">
      {back}

      {/* Who this career is */}
      <header className="career-hero relative overflow-hidden rounded-[2rem] border border-hairline p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="neutral">{dict.careers.families[career.family]}</Badge>
          {isActive && <Badge variant="sky">{t.yourCareer}</Badge>}
        </div>
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-on-surface">
            {info.title}
          </h1>
          <p className="text-base text-on-surface-variant">{info.subtitle}</p>
          <p className="text-sm text-on-surface leading-relaxed">{info.description}</p>
        </div>
        <div className="flex flex-wrap gap-3 pt-1">
          {isActive ? (
            <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary-container text-on-secondary-fixed text-sm font-bold">
              <Check className="w-4 h-4" aria-hidden="true" />
              {t.isMyCareer}
            </span>
          ) : (
            <Button onClick={choose}>
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>{t.makeMyCareer}</span>
            </Button>
          )}
        </div>
      </header>

      {/* The numbers that matter first */}
      <section aria-label={t.atAGlance} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-on-surface">
            <Wallet className="w-4 h-4 text-secondary" aria-hidden="true" />
            {dict.careers.startingSalary}
            <Badge variant="sage">{dict.common.estimatedMy}</Badge>
          </div>
          <p className="text-lg font-bold text-on-surface leading-snug">{info.salaryRange}</p>
        </Card>
        <Card className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-on-surface">
            <TrendingUp className="w-4 h-4 text-primary" aria-hidden="true" />
            {dict.careers.marketDemand}
            <Badge variant="sunshine">{info.marketDemand}</Badge>
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed">{info.growthTrend}</p>
        </Card>
      </section>

      {/* Pay over a career */}
      <Card className="space-y-4">
        <h2 className="text-base font-bold text-on-surface">{t.salaryOverTime}</h2>
        <div className="space-y-3">
          {bands.map((band) => (
            <div
              key={band.label}
              className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[5.5rem_1fr_auto] items-center gap-3"
            >
              <span className="text-xs font-semibold text-on-surface-variant">{band.label}</span>
              <div className="h-3 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  className="salary-bar h-full rounded-full"
                  style={{
                    marginLeft: `${(band.range[0] / top) * 100}%`,
                    width: `${((band.range[1] - band.range[0]) / top) * 100}%`,
                  }}
                />
              </div>
              <span className="col-start-2 sm:col-start-auto text-xs font-bold text-on-surface whitespace-nowrap">
                {rm(band.range[0])} – {rm(band.range[1])} {dict.common.perMonth}
              </span>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-outline">
          {dict.common.sourceLabel}: {info.salarySource}
        </p>
      </Card>

      {/* Skills */}
      <Card className="space-y-3">
        <h2 className="text-base font-bold text-on-surface">{dict.careers.topSkills}</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {info.topSkills.map((skill) => (
            <li
              key={skill}
              className="flex items-start gap-2 p-3 rounded-xl bg-surface-container-low border border-hairline text-sm font-semibold text-on-surface"
            >
              <Sparkles className="w-4 h-4 text-tertiary shrink-0 mt-0.5" aria-hidden="true" />
              {skill}
            </li>
          ))}
        </ul>
      </Card>

      {/* Pathway, in order */}
      <Card className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-on-surface">{t.pathwayTitle}</h2>
          <p className="text-xs text-on-surface-variant mt-0.5">{t.pathwayHint}</p>
        </div>
        <ol className="career-steps">
          {steps.map(({ Icon, title, items, text }) => (
            <li key={title}>
              <span className="career-step-dot">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="space-y-1.5 min-w-0">
                <h3 className="text-sm font-bold text-on-surface">{title}</h3>
                {text && <p className="text-sm text-on-surface-variant leading-relaxed">{text}</p>}
                {items && (
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((item) => (
                      <Badge key={item} variant="neutral">
                        {item}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Card>

      {/* Practice this career */}
      <Card className="space-y-3">
        <div>
          <h2 className="text-base font-bold text-on-surface">{t.practiceTitle}</h2>
          <p className="text-xs text-on-surface-variant mt-0.5">{t.practiceHint}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/modes/study?career=${career.id}`} className="career-try">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            {dict.practice.studyTitle}
          </Link>
          <Link href={`/modes/quiz?career=${career.id}`} className="career-try">
            <HelpCircle className="w-4 h-4" aria-hidden="true" />
            {dict.practice.quizTitle}
          </Link>
          <Link href={`/simulation?career=${career.id}`} className="career-try">
            <Play className="w-4 h-4" aria-hidden="true" />
            {dict.careers.launchSimulation}
          </Link>
        </div>
      </Card>

      {back}
    </div>
  );
}
