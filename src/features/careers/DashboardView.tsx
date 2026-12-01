"use client";

import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Award,
  BarChart3,
  BookOpen,
  Check,
  Clock,
  ListChecks,
  Map,
  Sparkles,
  ThumbsUp,
  Wallet,
  Zap,
} from "lucide-react";
import { Badge, Button, Card, ProgressBar, type BadgeProps } from "@/components/ui";
import { CAREERS, getCareerById } from "@/content/careers";
import { copy } from "@/content/i18n/sections/dashboard";
import { copy as sharedCopy } from "@/content/i18n/sections/shared";
import { useIsFirstVisit } from "@/features/auth/useIsFirstVisit";
import { useSession } from "@/features/auth/useSession";
import { LandingView } from "@/features/onboarding/LandingView";
import {
  ACTIVITY_KINDS,
  activityHref,
  getCareerProgress,
  type ActivityKind,
} from "@/features/progression/careerProgress";
import { DAILY_QUEST_ID, getDailyQuestStatus } from "@/features/progression/dailyQuest";
import { getLevelProgress } from "@/features/progression/levelProgress";
import { DAILY_QUEST_XP } from "@/features/progression/math";
import { useProgressionStore } from "@/features/progression/useProgressionStore";
import { useScreenLocale } from "@/features/progression/useScreenLocale";
import { useSettingsStore } from "@/features/settings/useSettingsStore";
import { getDictionary } from "@/lib/i18n";
import { useLocale } from "@/lib/useLocale";
import { playSound } from "@/utils/sound";

const SKILL_TONES = ["primary", "secondary", "tertiary"] as const;

const KIND_BADGES: Record<ActivityKind, BadgeProps["variant"]> = {
  study: "sky",
  quiz: "sage",
  scenario: "blush",
};

export function DashboardLoading() {
  const locale = useLocale();
  return (
    <div role="status" className="min-h-[50vh] flex items-center justify-center">
      <div
        className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin"
        aria-hidden="true"
      />
      <span className="sr-only">{copy[locale].loading}</span>
    </div>
  );
}

/** The home screen: first-time visitors see the landing page, everyone else the dashboard. */
export function HomeView() {
  const isFirstVisit = useIsFirstVisit();

  if (isFirstVisit === null) return <DashboardLoading />;
  return isFirstVisit ? <LandingView /> : <SyncedDashboard />;
}

function SyncedDashboard() {
  // Loads the signed-in account's saved progress.
  useSession();
  return <DashboardView />;
}

/** Reads progress saved in the browser, so render it only after hydration (see HomeView). */
export function DashboardView() {
  const {
    profile,
    totalXp,
    simulatedSalary,
    completedQuests,
    completedActivityIds,
    completeQuest,
    skills,
  } = useProgressionStore();
  const { locale, localHref } = useScreenLocale();

  const dict = getDictionary(locale);
  const text = copy[locale];
  const shared = sharedCopy[locale];
  const activeCareer = getCareerById(profile.activeCareerId) ?? CAREERS[0];
  const career = activeCareer.i18n[locale];
  const level = getLevelProgress(totalXp);
  const progress = getCareerProgress(activeCareer.id, completedActivityIds);
  const questStatus = getDailyQuestStatus({
    careerActivitiesCompleted: progress.completed,
    completedQuests,
    completedActivityIds,
  });
  const questDone = questStatus === "locked" ? 0 : 1;
  const nextHref = localHref(
    progress.next ? activityHref(progress.next.kind, progress.next.activity.id) : "/modes"
  );
  const questBadge = {
    locked: text.quest.locked,
    ready: text.quest.ready,
    claimed: dict.practice.completedBadge,
  }[questStatus];

  const handleClaimQuest = () => {
    if (questStatus !== "ready") return;
    completeQuest(DAILY_QUEST_ID, DAILY_QUEST_XP);
    if (useSettingsStore.getState().soundEffectsEnabled) playSound("success");
  };

  return (
    <div
      className="space-y-6 max-w-7xl mx-auto w-full animate-fade-in"
      data-purpose="dashboard-main-content"
    >
      {/* Where you are and what to do next, with your numbers beside it */}
      <section
        className="dash-hero relative overflow-hidden rounded-[2rem] border border-hairline shadow-card grid grid-cols-1 xl:grid-cols-[1.5fr_1fr]"
        data-purpose="hero-banner"
      >
        <div className="relative z-10 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
          <Badge variant="sunshine" className="mb-4 w-fit">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            {dict.dashboard.heroBadge}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-on-surface tracking-tight leading-tight">
            {career.title}
          </h2>
          <p className="mt-3 text-sm md:text-base text-on-surface-variant leading-relaxed max-w-lg">
            {career.subtitle}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href={nextHref} className="dash-cta">
              <span>{dict.dashboard.continueJourney}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link href={localHref("/paths")} className="dash-ghost">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>{dict.dashboard.tryOtherCareers}</span>
            </Link>
          </div>
        </div>

        <div
          className="relative z-10 p-5 sm:p-6 lg:p-8 flex flex-col gap-3 justify-center border-t xl:border-t-0 xl:border-l border-hairline/70 sm:grid sm:grid-cols-3 xl:flex"
          data-purpose="stat-metrics"
        >
          <div className="dash-stat">
            <div
              className="level-ring shrink-0"
              style={{ "--ring": `${level.percent}%` } as React.CSSProperties}
              role="progressbar"
              aria-label={text.levelProgressLabel}
              aria-valuenow={level.percent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span className="text-[11px] font-bold text-on-surface">
                {shared.level} {level.level}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-xl font-bold text-on-surface flex items-center gap-1.5 whitespace-nowrap">
                <Award className="w-4 h-4 text-on-sunshine-container" aria-hidden="true" />
                {totalXp.toLocaleString()} XP
              </p>
              <p className="text-xs text-on-surface-variant">
                {text.xpToLevel(level.xpToNextLevel, level.level + 1)}
              </p>
            </div>
          </div>

          <div className="dash-stat">
            <div className="dash-stat-icon bg-secondary-container text-on-secondary-fixed">
              <Wallet className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xl font-bold text-on-surface whitespace-nowrap">
                RM {simulatedSalary.toLocaleString()}{" "}
                <span className="text-xs font-normal text-on-surface-variant">
                  {shared.perMonth}
                </span>
              </p>
              <p className="text-xs text-on-surface-variant">{shared.estimatedMy}</p>
            </div>
          </div>

          <div className="dash-stat">
            <div className="dash-stat-icon bg-tertiary-container text-on-tertiary-fixed">
              <ListChecks className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xl font-bold text-on-surface whitespace-nowrap">
                {text.activitiesCount(progress.completed, progress.total)}
              </p>
              <p className="text-xs text-on-surface-variant flex flex-wrap items-center gap-1.5">
                <span>{text.activitiesCaption}</span>
                <Badge variant="sunshine" className="text-[10px] px-1.5 py-0">
                  <Zap className="w-3 h-3" aria-hidden="true" />
                  Nebula
                </Badge>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Up next and today's quest */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6" data-purpose="quest-and-roadmap">
        <Card className="lg:col-span-2 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-secondary-container text-on-secondary-fixed flex items-center justify-center">
                <ThumbsUp className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-on-surface">
                {dict.dashboard.recommendedTitle}
              </h3>
            </div>
            <Link href={localHref("/modes")} className="dash-link">
              {dict.dashboard.viewAllRecommendations}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
          <p className="text-xs text-on-surface-variant mb-4">
            {text.recommended.subtitle(career.title)}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {ACTIVITY_KINDS.map((kind) => {
              const { next, first } = progress.kinds[kind];
              const activity = next ?? first;
              if (!activity) return null;
              const kindCopy = text.recommended.kinds[kind];
              return (
                <li key={kind}>
                  <Link
                    href={localHref(activityHref(kind, activity.id))}
                    className="dash-tile group h-full"
                  >
                    <Badge variant={KIND_BADGES[kind]} className="text-[10px] px-2 py-0.5 w-fit">
                      {kindCopy.badge}
                    </Badge>
                    <span className="text-sm font-bold text-on-surface leading-snug flex-1">
                      {activity.i18n[locale].title}
                    </span>
                    {!next && (
                      <span className="text-[11px] text-on-surface-variant">
                        {text.recommended.allDone}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                      {next ? kindCopy.cta : text.recommended.again}
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card className="flex flex-col justify-between dash-quest">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="sunshine">
                <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                {dict.dashboard.dailyQuest}
              </Badge>
              <div className="flex items-center gap-1.5">
                <Badge variant="sky">+{DAILY_QUEST_XP} XP</Badge>
                <Badge variant="sage">{questBadge}</Badge>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-on-surface">{text.quest.title}</h3>
              <p className="mt-1 text-xs md:text-sm text-on-surface-variant leading-relaxed">
                {text.quest.description(career.title)}
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-on-surface mb-1.5">
                <span>{text.quest.progressLabel}</span>
                <span className="text-on-surface-variant font-medium">
                  {text.quest.progress(questDone)}
                </span>
              </div>
              <ProgressBar value={questDone} max={1} label={text.quest.progressLabel} />
            </div>
          </div>

          <div className="mt-5">
            {questStatus === "claimed" ? (
              <div className="w-full py-2.5 px-3 rounded-xl bg-secondary-container border border-secondary-fixed-dim text-on-secondary-fixed text-sm font-bold flex items-center justify-center gap-2 text-center">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{text.quest.claimed(DAILY_QUEST_XP)}</span>
              </div>
            ) : questStatus === "ready" ? (
              <Button onClick={handleClaimQuest} className="w-full quest-ready">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>{text.quest.claim(DAILY_QUEST_XP)}</span>
              </Button>
            ) : (
              <Link href={nextHref} className="dash-cta w-full justify-center">
                <span>{dict.dashboard.startQuest}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </Card>
      </section>

      {/* Your path and your skills */}
      <section
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        data-purpose="skills-and-recommendations"
      >
        <Card className="flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-primary-container text-on-primary-fixed flex items-center justify-center">
                  <Map className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-on-surface">
                  {dict.dashboard.careerRoadmap}
                </h3>
              </div>
              <Link href={localHref("/paths")} className="dash-link">
                {dict.dashboard.viewFullRoadmap}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-2">
                <span className="text-on-surface-variant">{text.roadmap.completedLabel}</span>
                <span className="text-primary font-bold text-sm">
                  {text.activitiesCount(progress.completed, progress.total)}
                </span>
              </div>
              <ProgressBar
                value={progress.completed}
                max={progress.total || 1}
                label={text.roadmap.progressLabel}
              />
            </div>

            <ol className="dash-path">
              <li>
                <span className="dash-path-dot bg-secondary-container text-on-secondary-fixed">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    {text.roadmap.spmSubjects}
                  </p>
                  <p className="text-sm font-semibold text-on-surface">
                    {career.spmSubjects.slice(0, 3).join(", ")}
                  </p>
                </div>
              </li>
              <li>
                <span className="dash-path-dot bg-primary-container text-on-primary-fixed">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    {text.roadmap.universities}
                  </p>
                  <p className="text-sm font-semibold text-on-surface">
                    {career.uniExamples.join(", ")}
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </Card>

        <Card className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-sunshine-container text-on-sunshine-container flex items-center justify-center">
                  <BarChart3 className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-on-surface">
                  {dict.dashboard.skillProgress}
                </h3>
              </div>
              <Link href={localHref("/profile")} className="dash-link">
                {dict.dashboard.viewAllSkills}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
            <p className="text-xs text-on-surface-variant mb-5">
              {text.skills.subtitle(career.title)}
            </p>

            <div className="space-y-4">
              {activeCareer.coreSkills.map((skillId, index) => {
                const skill = skills[skillId] ?? { xp: 0, competency: 0 };
                const label = shared.skills[skillId];
                return (
                  <div key={skillId}>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-1.5">
                      <span className="text-on-surface">{label}</span>
                      <span className="text-primary font-bold">
                        {skill.competency}% ({skill.xp} XP)
                      </span>
                    </div>
                    <ProgressBar
                      value={skill.competency}
                      label={text.skills.competencyLabel(label)}
                      tone={SKILL_TONES[index % SKILL_TONES.length]}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
