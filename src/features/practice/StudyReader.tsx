"use client";

import { BookOpen, CheckCircle2, Clock } from "lucide-react";
import { Badge, Button, Card, PageHeader } from "@/components/ui";
import { copy } from "@/content/i18n/sections/practice";
import { copy as sharedCopy } from "@/content/i18n/sections/shared";
import type { Locale, StudyLessonContent } from "@/content/schemas";
import { STUDY_LESSONS, getStudiesByCareer } from "@/content/studies";
import { PlayerEmptyState, PlayerToolbar } from "@/features/practice/PlayerChrome";
import { PracticeLoading } from "@/features/practice/PracticeLoading";
import { ReadAloudButton } from "@/features/practice/ReadAloudButton";
import { playSuccessSound } from "@/features/practice/playSuccessSound";
import { useActivityPlayer } from "@/features/practice/useActivityPlayer";
import { useProgressionStore } from "@/features/progression/useProgressionStore";
import { getDictionary, pickLocalized } from "@/lib/i18n";

function LessonSession({ lesson, locale }: { lesson: StudyLessonContent; locale: Locale }) {
  const { completedActivityIds, completeActivity } = useProgressionStore();
  const dict = getDictionary(locale);
  const lessonI18n = pickLocalized(lesson.i18n, locale);
  const skill = sharedCopy[locale].skills[lesson.skillId];
  const isCompleted = completedActivityIds.includes(lesson.id);

  const spokenText = [
    lessonI18n.title,
    ...lessonI18n.sections.flatMap((section) => [
      section.heading,
      ...section.body,
      ...(section.keyTerms ?? []).map((item) => `${item.term}: ${item.definition}`),
    ]),
  ].join(". ");

  const handleMarkComplete = () => {
    completeActivity({
      activityId: lesson.id,
      xpReward: lesson.xpReward,
      skillImpacts: [{ skillId: lesson.skillId, xp: lesson.xpReward, competencyDelta: 5 }],
      missionCountDelta: 1,
    });
    playSuccessSound();
  };

  return (
    <>
      <PageHeader
        eyebrow={dict.practice.studyTitle}
        title={lessonI18n.title}
        action={<ReadAloudButton text={spokenText} locale={locale} />}
      />

      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="neutral">
          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{copy[locale].minutes(lesson.readMinutes)}</span>
        </Badge>
        <Badge variant="sky">
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{skill}</span>
        </Badge>
        {isCompleted && <Badge variant="sage">{dict.practice.completedBadge}</Badge>}
      </div>

      <div className="space-y-4">
        {lessonI18n.sections.map((section, idx) => (
          <Card key={idx} className="space-y-3">
            <h2 className="text-lg font-bold text-on-surface">{section.heading}</h2>
            <div className="space-y-2.5 text-sm text-on-surface-variant leading-relaxed">
              {section.body.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>
            {section.keyTerms && section.keyTerms.length > 0 && (
              <div className="pt-3 border-t border-hairline grid gap-2 sm:grid-cols-2">
                {section.keyTerms.map((kt, kIdx) => (
                  <div
                    key={kIdx}
                    className="p-3 rounded-xl bg-surface-container-low border border-hairline text-xs"
                  >
                    <p className="font-bold text-on-surface">{kt.term}</p>
                    <p className="text-on-surface-variant mt-0.5">{kt.definition}</p>
                  </div>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>

      <Card
        variant="muted"
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="text-xs text-on-surface-variant">
          {isCompleted ? dict.practice.replayNotice : `+${lesson.xpReward} XP · ${skill}`}
        </div>
        <Button onClick={handleMarkComplete} disabled={isCompleted}>
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          <span>{isCompleted ? dict.practice.completedBadge : dict.practice.markComplete}</span>
        </Button>
      </Card>
    </>
  );
}

export function StudyReader() {
  const { hydrated, locale, localHref, activities, activity, select } = useActivityPlayer(
    getStudiesByCareer,
    STUDY_LESSONS
  );

  if (!hydrated) return <PracticeLoading screen="study" locale={locale} />;

  if (!activity) {
    return (
      <PlayerEmptyState
        locale={locale}
        backHref={localHref("/modes")}
        title={getDictionary(locale).practice.studyTitle}
      />
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-4 space-y-6 animate-fade-in">
      <PlayerToolbar
        locale={locale}
        backHref={localHref("/modes")}
        pickerLabel={copy[locale].picker.study}
        activities={activities}
        selectedId={activity.id}
        onSelect={select}
      />
      <LessonSession key={activity.id} lesson={activity} locale={locale} />
    </div>
  );
}
