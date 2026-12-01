import React from "react";
import { Badge, Card } from "@/components/ui";
import { getCareerById } from "@/content/careers";
import { copy as leaderboardCopy } from "@/content/i18n/sections/leaderboard";
import { copy as sharedCopy } from "@/content/i18n/sections/shared";
import type { Locale } from "@/content/schemas";
import type { LeaderboardEntry } from "@/data/leaderboard";
import { getDictionary } from "@/lib/i18n";

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  locale: Locale;
  /** True when every row except the student's own is a built-in dummy player. */
  isSample: boolean;
}

/** On narrow screens the career and XP columns move under the player's name. */
export function LeaderboardTable({ entries, locale, isSample }: LeaderboardTableProps) {
  const t = leaderboardCopy[locale];
  const dict = getDictionary(locale).leaderboard;
  const perMonth = sharedCopy[locale].perMonth;

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse" aria-label={t.tableLabel}>
          <thead>
            <tr className="border-b border-hairline bg-surface-container-low text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
              <th className="py-3.5 px-2 sm:px-5">{dict.rankHeader}</th>
              <th className="py-3.5 px-2 sm:px-5">{dict.playerHeader}</th>
              <th className="hidden lg:table-cell py-3.5 px-5">{dict.careerHeader}</th>
              <th className="hidden sm:table-cell py-3.5 px-5 text-right">{dict.xpHeader}</th>
              <th className="py-3.5 px-2 sm:px-5 text-right">{dict.salaryHeader}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline text-sm">
            {entries.map((entry, idx) => {
              const career = getCareerById(entry.activeCareerId);
              const careerTitle = career?.i18n[locale].title ?? entry.activeCareerId;
              const xp = `${entry.totalXp.toLocaleString("en-MY")} XP`;
              return (
                <tr
                  key={`${entry.username}-${idx}`}
                  className={
                    entry.isCurrentUser
                      ? "bg-primary-container/35 font-semibold"
                      : "hover:bg-surface-container-low/60 transition-colors"
                  }
                >
                  <td className="py-3.5 px-2 sm:px-5 font-bold text-on-surface">#{idx + 1}</td>
                  <td className="py-3.5 px-2 sm:px-5">
                    <div className="flex items-center gap-3">
                      <div className="hidden sm:flex w-8 h-8 rounded-full bg-primary-fixed text-on-primary-fixed font-bold text-xs items-center justify-center shrink-0">
                        {entry.avatarChar}
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-on-surface wrap-anywhere">{entry.username}</span>
                          {entry.isCurrentUser ? (
                            <Badge variant="sky">{dict.youBadge}</Badge>
                          ) : (
                            isSample && <Badge variant="neutral">{t.sampleBadge}</Badge>
                          )}
                        </div>
                        <p className="lg:hidden text-xs font-normal text-on-surface-variant">
                          {careerTitle}
                        </p>
                        <p className="sm:hidden text-xs font-bold text-on-surface">{xp}</p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden lg:table-cell py-3.5 px-5 text-on-surface-variant">
                    {careerTitle}
                  </td>
                  <td className="hidden sm:table-cell py-3.5 px-5 text-right font-bold text-on-surface whitespace-nowrap">
                    {xp}
                  </td>
                  <td className="py-3.5 px-2 sm:px-5 text-right font-bold text-secondary">
                    <span className="whitespace-nowrap">
                      RM {entry.simulatedSalary.toLocaleString("en-MY")}
                    </span>{" "}
                    <span className="whitespace-nowrap">{perMonth}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
