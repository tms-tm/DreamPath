"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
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
import { useSession } from "@/features/auth/useSession";
import { useProfileStore } from "@/features/profile/useProfileStore";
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
import { useHydrated } from "@/lib/useHydrated";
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

/** The home screen: first-time visitors go to onboarding, everyone else sees the dashboard. */
export function HomeView() {
  const router = useRouter();
  const { isOnboarded } = useProfileStore();
  const { isAuthenticated, isLoading } = useSession();
  const hydrated = useHydrated();

  useEffect(() => {
    if (!hydrated || isLoading) return;

    if (!isOnboarded && !isAuthenticated) {
      router.replace("/onboarding");
    }
  }, [hydrated, isLoading, isOnboarded, isAuthenticated, router]);

  if (!hydrated || isLoading || (!isOnboarded && !isAuthenticated)) {
    return <DashboardLoading />;
  }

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
      className="space-y-7 max-w-7xl mx-auto w-full animate-fade-in"
      data-purpose="dashboard-main-content"
    >
      {/* Stat Summary Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5" data-purpose="stat-metrics">
        <Card className="p-5 hover:shadow-card transition-shadow">
          <div className="flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sunshine-container text-on-sunshine-container flex items-center justify-center">
                <Award className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold text-on-surface">
                {totalXp.toLocaleString()} XP
              </span>
            </div>
            <Badge variant="sky">
              {shared.level} {level.level}
            </Badge>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-end text-[11px] font-medium text-on-surface-variant">
              <span>{text.xpToLevel(level.xpToNextLevel, level.level + 1)}</span>
            </div>
            <ProgressBar value={level.percent} label={text.levelProgressLabel} />
          </div>
        </Card>

        <Card className="p-5 hover:shadow-card transition-shadow flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-secondary-container text-on-secondary-fixed flex items-center justify-center">
              <Wallet className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="text-xl font-bold text-on-surface">
                RM {simulatedSalary.toLocaleString()}{" "}
                <span className="text-xs font-normal text-on-surface-variant">
                  {shared.perMonth}
                </span>
              </div>
              <p className="text-xs font-medium text-on-surface-variant mt-0.5">
                {shared.estimatedMy}
              </p>
            </div>
          </div>
          <Badge variant="sage" className="max-w-full leading-snug">
            {career.title}
          </Badge>
        </Card>

        <Card className="p-5 hover:shadow-card transition-shadow flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-tertiary-container text-on-tertiary-fixed flex items-center justify-center">
              <ListChecks className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xl font-bold text-on-surface">
                {text.activitiesCount(progress.completed, progress.total)}
              </span>
              <p className="text-xs font-medium text-on-surface-variant mt-0.5">
                {text.activitiesCaption}
              </p>
            </div>
          </div>
          <Badge variant="sunshine">
            <Zap className="w-3 h-3" aria-hidden="true" />
            Nebula
          </Badge>
        </Card>
      </section>

      {/* Hero Banner */}
      <section
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-tertiary-container/60 via-surface-container-low to-primary-container/60 border border-hairline p-6 sm:p-8 md:p-10 shadow-soft"
        data-purpose="hero-banner"
      >
        <div className="relative z-10 max-w-xl">
          <Badge variant="sunshine" className="mb-4 uppercase tracking-wide">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            {dict.dashboard.heroBadge}
          </Badge>

          <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface tracking-tight">
            {career.title}
          </h2>
          <p className="mt-2 text-sm md:text-base text-on-surface-variant leading-relaxed">
            {career.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href={nextHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-container hover:bg-primary-fixed-dim text-on-primary-fixed text-sm font-bold shadow-soft transition-all"
            >
              <span>{dict.dashboard.continueJourney}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href={localHref("/paths")}
              className="text-sm font-semibold text-on-surface hover:text-primary inline-flex items-center gap-1 transition-colors"
            >
              <span>{dict.dashboard.tryOtherCareers}</span>
              <span className="text-xs font-bold" aria-hidden="true">
                &gt;
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Middle Two Column Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-purpose="quest-and-roadmap">
        <Card className="flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="sunshine" className="uppercase">
                  <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                  {dict.dashboard.dailyQuest}
                </Badge>
                <Badge variant="sky">+{DAILY_QUEST_XP} XP</Badge>
              </div>
              <Badge variant="sage">{questBadge}</Badge>
            </div>

            <div>
              <h3 className="text-lg font-bold text-on-surface">{text.quest.title}</h3>
              <p className="mt-1 text-xs md:text-sm text-on-surface-variant leading-relaxed">
                {text.quest.description(career.title)}
              </p>
            </div>

            <div className="pt-2">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-on-surface mb-1.5">
                <span>{text.quest.progressLabel}</span>
                <span className="text-on-surface-variant font-medium">
                  {text.quest.progress(questDone)}
                </span>
              </div>
              <ProgressBar value={questDone} max={1} label={text.quest.progressLabel} />
            </div>
          </div>

          <div className="mt-6">
            {questStatus === "claimed" ? (
              <div className="w-full py-2.5 px-3 rounded-xl bg-secondary-container border border-secondary-fixed-dim text-on-secondary-fixed text-sm font-bold flex items-center justify-center gap-2 text-center">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{text.quest.claimed(DAILY_QUEST_XP)}</span>
              </div>
            ) : questStatus === "ready" ? (
              <Button onClick={handleClaimQuest} className="w-full">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>{text.quest.claim(DAILY_QUEST_XP)}</span>
              </Button>
            ) : (
              <Link
                href={nextHref}
                className="w-full py-2.5 px-3 rounded-xl bg-primary-container hover:bg-primary-fixed-dim text-on-primary-fixed text-sm font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <span>{dict.dashboard.startQuest}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </Card>

        <Card className="flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-primary-container text-on-primary-fixed flex items-center justify-center">
                  <Map className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-on-surface">
                  {dict.dashboard.careerRoadmap}
                </h3>
              </div>
              <Badge variant="sky" className="max-w-full leading-snug">
                {career.title}
              </Badge>
            </div>

            <div className="bg-surface-container-low border border-hairline rounded-xl p-3.5">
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

            <div className="space-y-3.5 pt-1">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-secondary-container border border-secondary-fixed-dim flex items-center justify-center text-on-secondary-fixed flex-shrink-0 mt-0.5">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block">
                    {text.roadmap.spmSubjects}
                  </span>
                  <p className="text-xs md:text-sm font-semibold text-on-surface">
                    {career.spmSubjects.slice(0, 3).join(", ")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary-container border border-primary-fixed-dim flex items-center justify-center text-on-primary-fixed flex-shrink-0 mt-0.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block">
                    {text.roadmap.universities}
                  </span>
                  <p className="text-xs md:text-sm font-semibold text-on-surface">
                    {career.uniExamples.join(", ")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Link
              href={localHref("/paths")}
              className="w-full py-2.5 rounded-xl border border-hairline bg-surface-container-lowest hover:bg-surface-container-low text-on-surface text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <BookOpen className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
              <span>{dict.dashboard.viewFullRoadmap}</span>
            </Link>
          </div>
        </Card>
      </section>

      {/* Bottom Two Column Grid */}
      <section
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        data-purpose="skills-and-recommendations"
      >
        <Card className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="w-7 h-7 rounded-lg bg-sunshine-container text-on-sunshine-container flex items-center justify-center">
                <BarChart3 className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-on-surface">
                {dict.dashboard.skillProgress}
              </h3>
            </div>
            <p className="text-xs text-on-surface-variant mb-6">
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

          <div className="mt-6 pt-4 text-center border-t border-hairline">
            <Link
              href={localHref("/profile")}
              className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1 transition-colors"
            >
              <span>{dict.dashboard.viewAllSkills}</span>
              <span className="text-xs" aria-hidden="true">
                &gt;
              </span>
            </Link>
          </div>
        </Card>

        <Card className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="w-7 h-7 rounded-lg bg-secondary-container text-on-secondary-fixed flex items-center justify-center">
                <ThumbsUp className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-on-surface">
                {dict.dashboard.recommendedTitle}
              </h3>
            </div>
            <p className="text-xs text-on-surface-variant mb-4">
              {text.recommended.subtitle(career.title)}
            </p>

            <div className="space-y-2.5">
              {ACTIVITY_KINDS.map((kind) => {
                const { next, first } = progress.kinds[kind];
                const activity = next ?? first;
                if (!activity) return null;
                const kindCopy = text.recommended.kinds[kind];
                return (
                  <div
                    key={kind}
                    className="bg-surface-container-low border border-hairline rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <Badge variant={KIND_BADGES[kind]} className="text-[10px] px-2 py-0.5">
                        {kindCopy.badge}
                      </Badge>
                      <h4 className="text-xs font-bold text-on-surface">
                        {activity.i18n[locale].title}
                      </h4>
                      {!next && (
                        <p className="text-[11px] text-on-surface-variant">
                          {text.recommended.allDone}
                        </p>
                      )}
                    </div>
                    <Link
                      href={localHref(activityHref(kind, activity.id))}
                      className="px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-hairline hover:bg-surface-container text-on-surface text-xs font-semibold text-center shrink-0 transition-colors"
                    >
                      {next ? kindCopy.cta : text.recommended.again}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-4 text-center border-t border-hairline">
            <Link
              href={localHref("/modes")}
              className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1 transition-colors"
            >
              <span>{dict.dashboard.viewAllRecommendations}</span>
              <span className="text-xs" aria-hidden="true">
                &gt;
              </span>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}
