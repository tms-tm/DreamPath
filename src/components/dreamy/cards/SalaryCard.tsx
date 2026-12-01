"use client";

import React from "react";
import { Wallet } from "lucide-react";
import { Badge, Button } from "@/components/ui";
import { CAREERS, DEFAULT_CAREER_ID, getCareerById } from "@/content/careers";
import { copy as dreamyCopy } from "@/content/i18n/sections/dreamy";
import { DREAMY_KB, getDreamyCareer } from "@/content/dreamy-kb";
import { useLocale } from "@/lib/useLocale";

interface SalaryCardProps {
  careerKey?: string;
  onCompareCareer?: (careerKey: string) => void;
}

export function SalaryCard({ careerKey = DEFAULT_CAREER_ID, onCompareCareer }: SalaryCardProps) {
  const locale = useLocale();

  const activeCareer = getCareerById(careerKey) ?? getCareerById(DEFAULT_CAREER_ID)!;
  const dreamyEntry = getDreamyCareer(activeCareer.id) ?? DREAMY_KB[DEFAULT_CAREER_ID];
  const info = activeCareer.i18n[locale];

  const s = dreamyEntry.salaryRange;
  // Bars are drawn against the highest senior salary in the catalog.
  const maxScale = Math.max(...CAREERS.map((c) => c.salaryRange.senior[1]));

  const rm = ([a, b]: [number, number]) =>
    `RM ${a.toLocaleString("en-MY")} – RM ${b.toLocaleString("en-MY")}`;
  const thousands = (n: number) => (n / 1000).toLocaleString("en-MY", { maximumFractionDigits: 1 });
  const rmShort = ([a, b]: [number, number]) => `RM ${thousands(a)}k – ${thousands(b)}k`;

  const t = dreamyCopy[locale].salary;

  const ranges = [
    {
      label: t.entry,
      years: t.entryYears,
      range: s.entry,
      widthPct: Math.round((s.entry[1] / maxScale) * 100),
      colorClass: "bg-primary-container",
    },
    {
      label: t.mid,
      years: t.midYears,
      range: s.mid,
      widthPct: Math.round((s.mid[1] / maxScale) * 100),
      colorClass: "bg-primary",
    },
    {
      label: t.senior,
      years: t.seniorYears,
      range: s.senior,
      widthPct: Math.round((s.senior[1] / maxScale) * 100),
      colorClass: "bg-secondary",
    },
  ];

  const otherCareers = CAREERS.filter((c) => c.id !== activeCareer.id);

  return (
    <div className="bg-surface-container-lowest border border-hairline rounded-2xl p-5 shadow-soft space-y-5 max-w-full">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-hairline">
        <div className="flex items-center gap-2">
          <Wallet className="w-4 h-4 text-secondary" aria-hidden="true" />
          <h3 className="text-base font-bold text-on-surface">{t.title(info.title)}</h3>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <Badge variant="sage">{dreamyEntry.estimatedBadge}</Badge>
          <Badge variant="sky">{t.badge}</Badge>
        </div>
      </div>

      {/* Main Salary Callout */}
      <div>
        <div className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
          {rm(s.entry)}
        </div>
        <p className="text-xs text-on-surface-variant mt-1">{t.perMonth}</p>
        <p className="text-xs text-on-surface mt-2">{info.salaryRange}</p>
      </div>

      {/* Market demand and growth */}
      <div className="space-y-1.5 text-xs bg-surface-container-low p-3 rounded-xl border border-hairline">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-on-surface">{t.demand}</span>
          <Badge variant="sunshine">{info.marketDemand}</Badge>
        </div>
        <p className="text-on-surface-variant leading-relaxed">{info.growthTrend}</p>
      </div>

      {/* 3 Salary Progression Tiers */}
      <div className="space-y-4 pt-1">
        {ranges.map((row) => (
          <div key={row.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold text-on-surface">
                {row.label}{" "}
                <span className="font-normal text-on-surface-variant text-xs">({row.years})</span>
              </span>
              <span className="font-bold text-on-surface">{rmShort(row.range)}</span>
            </div>
            <div className="w-full h-2.5 bg-surface-container-high rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${row.colorClass}`}
                style={{ width: `${row.widthPct}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Source Citation */}
      <div className="pt-2 text-[11px] text-outline flex items-center justify-between flex-wrap gap-2 border-t border-hairline">
        <span>
          {t.source} {dreamyEntry.i18n[locale].salarySource}
        </span>
      </div>

      {/* Career switcher buttons */}
      {onCompareCareer && (
        <div className="space-y-2 pt-1 border-t border-hairline">
          <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block">
            {t.compare}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {otherCareers.map((c) => (
              <Button
                key={c.id}
                size="sm"
                variant="secondary"
                onClick={() => onCompareCareer(c.id)}
                className="text-xs py-1 px-2.5 h-auto min-h-[36px] whitespace-normal text-left"
              >
                {c.i18n[locale].title}
              </Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
