'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, GraduationCap, Play, Sparkles, TrendingUp, Wallet } from 'lucide-react';
import { Badge, Button, Card, PageHeader } from '@/components/ui';
import { CAREERS, DEFAULT_CAREER_ID, getCareerById, resolveCareerId } from '@/content/careers';
import type { CareerContent } from '@/content/schemas';
import { useProfileStore } from '@/features/profile/useProfileStore';
import { useProgressionStore } from '@/features/progression/useProgressionStore';
import { useSettingsStore } from '@/features/settings/useSettingsStore';
import { getDictionary, type UiDictionary } from '@/lib/i18n';
import { useHydrated } from '@/lib/useHydrated';

interface CareerSectionProps {
  info: CareerContent['i18n']['en'];
  dict: UiDictionary;
}

function StartingSalary({ info, dict }: CareerSectionProps) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2 flex-wrap">
        <Wallet className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
        <span className="text-xs font-bold text-on-surface">{dict.careers.startingSalary}</span>
        <Badge variant="sage">{dict.common.estimatedMy}</Badge>
      </div>
      <p className="text-sm font-bold text-on-surface">{info.salaryRange}</p>
      <p className="text-[11px] text-outline">
        {dict.common.sourceLabel}: {info.salarySource}
      </p>
    </div>
  );
}

function MarketOutlook({ info, dict }: CareerSectionProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2 flex-wrap">
        <TrendingUp className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
        <span className="text-xs font-bold text-on-surface">{dict.careers.marketDemand}</span>
        <Badge variant="sunshine">{info.marketDemand}</Badge>
      </div>
      <p className="text-xs text-on-surface-variant leading-relaxed">
        <span className="font-semibold text-on-surface">{dict.careers.growthTrend}: </span>
        {info.growthTrend}
      </p>
    </div>
  );
}

function TopSkills({ info, dict }: CareerSectionProps) {
  return (
    <div className="space-y-1.5">
      <h4 className="text-xs font-bold text-on-surface flex items-center gap-1.5">
        <Sparkles className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
        <span>{dict.careers.topSkills}</span>
      </h4>
      <ol className="list-decimal pl-5 text-xs text-on-surface-variant space-y-0.5">
        {info.topSkills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ol>
    </div>
  );
}

function DegreePathway({ info, dict }: CareerSectionProps) {
  return (
    <div className="space-y-1.5">
      <h4 className="text-xs font-bold text-on-surface flex items-center gap-1.5">
        <GraduationCap className="w-3.5 h-3.5 text-tertiary" aria-hidden="true" />
        <span>{dict.careers.degreePathway}</span>
      </h4>
      <p className="text-xs text-on-surface-variant leading-relaxed">{info.degreePathway}</p>
    </div>
  );
}

function ChipList({
  title,
  items,
  variant,
}: {
  title: string;
  items: string[];
  variant: 'neutral' | 'sage' | 'sky';
}) {
  return (
    <div className="p-4 rounded-xl bg-surface border border-hairline space-y-2">
      <h3 className="text-xs font-bold text-on-surface uppercase tracking-wider flex items-center gap-1.5">
        <BookOpen className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
        <span>{title}</span>
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <Badge key={item} variant={variant}>
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}

export function CareerExplorerView() {
  const { profile, setActiveCareer: setProgressionCareer } = useProgressionStore();
  const { setActiveCareer: setProfileCareer } = useProfileStore();
  const { locale: savedLocale } = useSettingsStore();
  const hydrated = useHydrated();

  // Saved choices live in the browser, so the first render matches the server's defaults.
  const locale = hydrated ? savedLocale : 'en';
  const dict = getDictionary(locale);
  const activeCareer = getCareerById(
    hydrated ? resolveCareerId(profile.activeCareerId) : DEFAULT_CAREER_ID
  )!;
  const activeInfo = activeCareer.i18n[locale];

  const handleSwitch = (careerId: string) => {
    setProfileCareer(careerId);
    setProgressionCareer(careerId);
  };

  const bands = [
    { label: dict.careers.entryLevel, range: activeCareer.salaryRange.entry },
    { label: dict.careers.midLevel, range: activeCareer.salaryRange.mid },
    { label: dict.careers.seniorLevel, range: activeCareer.salaryRange.senior },
  ];

  return (
    <div
      className="space-y-8 max-w-7xl mx-auto w-full animate-fade-in"
      data-purpose="dashboard-content-body"
    >
      <PageHeader
        eyebrow={dict.careers.eyebrow}
        title={dict.careers.pageTitle}
        subtitle={dict.careers.pageSubtitle}
      />

      {/* Active career in detail */}
      <Card className="space-y-5" data-purpose="active-career-roadmap">
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-hairline gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-bold text-on-surface">{activeInfo.title}</h2>
              <Badge variant="sky">{dict.careers.activeTrack}</Badge>
            </div>
            <p className="text-xs text-on-surface-variant mt-1">{activeInfo.description}</p>
          </div>
          <Link
            href={locale === 'ms' ? '/simulation?lang=ms' : '/simulation'}
            className="px-5 py-2.5 rounded-xl bg-primary-container hover:bg-primary-fixed-dim text-on-primary-fixed text-xs font-bold transition-all inline-flex items-center gap-2 shrink-0"
          >
            <Play className="w-4 h-4" aria-hidden="true" />
            <span>{dict.careers.launchSimulation}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <StartingSalary info={activeInfo} dict={dict} />
          <MarketOutlook info={activeInfo} dict={dict} />
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-xs font-bold text-on-surface uppercase tracking-wider">
              {dict.careers.salaryBands}
            </h3>
            <Badge variant="sage">{dict.common.estimatedMy}</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {bands.map((band) => (
              <div
                key={band.label}
                className="p-4 rounded-xl bg-surface-container-low border border-hairline"
              >
                <span className="text-xs font-medium text-on-surface-variant">{band.label}</span>
                <div className="text-lg font-bold text-on-surface mt-1">
                  RM {band.range[0].toLocaleString('en-MY')} – RM{' '}
                  {band.range[1].toLocaleString('en-MY')} {dict.common.perMonth}
                </div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-outline">
            {dict.common.sourceLabel}: {activeInfo.salarySource}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <TopSkills info={activeInfo} dict={dict} />
          <DegreePathway info={activeInfo} dict={dict} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ChipList
            title={dict.careers.spmSubjects}
            items={activeInfo.spmSubjects}
            variant="neutral"
          />
          <ChipList title={dict.careers.preUPaths} items={activeInfo.preUPaths} variant="sage" />
          <ChipList title={dict.careers.uniExamples} items={activeInfo.uniExamples} variant="sky" />
        </div>
      </Card>

      {/* Whole catalog */}
      <Card data-purpose="explore-alternative-careers">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-on-surface">{dict.careers.allTracksTitle}</h2>
          <p className="text-xs text-on-surface-variant mt-0.5">{dict.careers.allTracksSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {CAREERS.map((career) => {
            const info = career.i18n[locale];
            const isActive = career.id === activeCareer.id;
            return (
              <article
                key={career.id}
                className={`p-4 rounded-xl border transition-all flex flex-col gap-4 ${
                  isActive
                    ? 'border-primary bg-surface-container-lowest shadow-soft'
                    : 'border-hairline bg-surface hover:bg-surface-container-lowest hover:border-primary'
                }`}
              >
                <div className="space-y-1.5">
                  <Badge variant="neutral">{dict.careers.families[career.family]}</Badge>
                  <h3 className="text-sm font-bold text-on-surface">{info.title}</h3>
                  <p className="text-xs text-on-surface-variant">{info.subtitle}</p>
                </div>
                <StartingSalary info={info} dict={dict} />
                <MarketOutlook info={info} dict={dict} />
                <TopSkills info={info} dict={dict} />
                <DegreePathway info={info} dict={dict} />
                <div className="mt-auto pt-3 border-t border-hairline flex justify-end">
                  <Button
                    size="sm"
                    variant={isActive ? 'primary' : 'secondary'}
                    aria-pressed={isActive}
                    onClick={() => handleSwitch(career.id)}
                  >
                    {isActive ? dict.careers.activeTrack : dict.careers.switchTrack}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
