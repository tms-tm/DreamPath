"use client";

import React, { useState } from "react";
import { ChevronDown, Info, Trophy, Wallet } from "lucide-react";
import { Badge, Button, Card, PageHeader } from "@/components/ui";
import { CAREERS } from "@/content/careers";
import { copy as leaderboardCopy } from "@/content/i18n/sections/leaderboard";
import { copy as sharedCopy } from "@/content/i18n/sections/shared";
import { LEADERBOARD_ENTRIES } from "@/data/leaderboard";
import { LeaderboardTable } from "@/features/leaderboard/LeaderboardTable";
import { rankEntries } from "@/features/leaderboard/ranking";
import { useRemoteLeaderboard } from "@/features/leaderboard/useRemoteLeaderboard";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useProgressionStore } from "@/features/progression/useProgressionStore";
import { getDictionary } from "@/lib/i18n";
import { useLocale } from "@/lib/useLocale";

export function LeaderboardView() {
  const { totalXp, simulatedSalary } = useProgressionStore();
  const { nickname, avatarChar, activeCareerId, leaderboardOptIn } = useProfileStore();
  const [selectedCareerId, setSelectedCareerId] = useState("all");
  const remoteEntries = useRemoteLeaderboard(leaderboardOptIn);
  const locale = useLocale();
  const t = leaderboardCopy[locale];
  const shared = sharedCopy[locale];
  const dict = getDictionary(locale).leaderboard;

  const rankedEntries = rankEntries({
    remoteEntries,
    sampleEntries: LEADERBOARD_ENTRIES,
    student: {
      username: nickname,
      avatarChar: avatarChar || "D",
      totalXp,
      simulatedSalary,
      activeCareerId,
    },
    optedIn: leaderboardOptIn,
    careerId: selectedCareerId,
  });

  const isSample = remoteEntries === null;
  const userRank = rankedEntries.findIndex((e) => e.isCurrentUser) + 1;
  const isPrivate = !isSample && !leaderboardOptIn;
  const rankLabel = userRank > 0 ? `#${userRank}` : isPrivate ? t.privateRank : t.notInList;
  const hasOtherPlayers = rankedEntries.some((entry) => !entry.isCurrentUser);

  return (
    <div className="flex flex-col w-full min-w-0 gap-7 animate-fade-in max-w-7xl mx-auto pb-12">
      <PageHeader
        eyebrow={t.eyebrow}
        title={dict.pageTitle}
        subtitle={t.subtitle(CAREERS.length)}
      />

      <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-sunshine-container text-on-sunshine-container text-xs font-semibold">
        <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p>{isSample ? t.sampleNote : t.liveNote}</p>
          {!leaderboardOptIn && <p>{isSample ? t.privateNote : dict.optInHint}</p>}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wide">
              {t.yourRank}
            </span>
            <p className="text-2xl font-bold text-on-surface mt-0.5">{rankLabel}</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-primary-container text-on-primary-fixed flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" aria-hidden="true" />
          </div>
        </Card>

        <Card className="p-5 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wide">
              {t.virtualSalary}
            </span>
            <p className="text-2xl font-bold text-secondary">
              RM {simulatedSalary.toLocaleString("en-MY")}{" "}
              <span className="text-xs font-normal text-on-surface-variant">{shared.perMonth}</span>
            </p>
            <Badge variant="sage">{shared.estimatedMy}</Badge>
          </div>
          <div className="w-11 h-11 rounded-xl bg-secondary-container text-on-secondary-fixed flex items-center justify-center shrink-0">
            <Wallet className="w-5 h-5" aria-hidden="true" />
          </div>
        </Card>

        <Card className="p-5">
          <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wide">
            {t.totalXp}
          </span>
          <p className="text-2xl font-bold text-on-surface mt-0.5">
            {totalXp.toLocaleString("en-MY")} XP
          </p>
        </Card>
      </div>

      {/* Career Filter */}
      <div className="flex flex-col gap-1.5 sm:max-w-md">
        <label htmlFor="leaderboard-career" className="text-xs font-bold text-on-surface">
          {t.filterLabel}
        </label>
        <div className="relative">
          <select
            id="leaderboard-career"
            value={selectedCareerId}
            onChange={(e) => setSelectedCareerId(e.target.value)}
            className="appearance-none w-full truncate min-h-[44px] pl-4 pr-10 py-2 rounded-xl border border-hairline bg-surface-container-lowest text-sm font-semibold text-on-surface hover:border-outline cursor-pointer"
          >
            <option value="all">{dict.allCareers}</option>
            {CAREERS.map((career) => (
              <option key={career.id} value={career.id}>
                {career.i18n[locale].title}
              </option>
            ))}
          </select>
          <ChevronDown
            className="w-4 h-4 text-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
        </div>
      </div>

      {selectedCareerId !== "all" && !hasOtherPlayers && (
        <Card className="flex flex-col items-center text-center gap-3">
          <h2 className="text-base font-bold text-on-surface">{t.emptyTitle}</h2>
          <p className="text-xs text-on-surface-variant">{t.emptyHint}</p>
          <Button size="sm" variant="secondary" onClick={() => setSelectedCareerId("all")}>
            {t.showAll}
          </Button>
        </Card>
      )}

      {rankedEntries.length > 0 && (
        <LeaderboardTable entries={rankedEntries} locale={locale} isSample={isSample} />
      )}
    </div>
  );
}
