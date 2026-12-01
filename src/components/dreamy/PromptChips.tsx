"use client";

import React from "react";
import type { Locale } from "@/content/schemas";
import type { DreamyPromptKind } from "@/features/dreamy/replies";
import { cn } from "@/lib/utils";

const CHIP_LABELS: Record<Locale, Record<DreamyPromptKind, string>> = {
  en: {
    matches: "Career matches",
    route: "Course pathway",
    salary: "Starting salary",
    demand: "Job demand",
    skills: "Top skills",
  },
  ms: {
    matches: "Padanan kerjaya",
    route: "Laluan kursus",
    salary: "Gaji permulaan",
    demand: "Permintaan kerja",
    skills: "Kemahiran utama",
  },
};

const CHIP_ORDER: DreamyPromptKind[] = ["matches", "route", "salary", "demand", "skills"];

interface PromptChipsProps {
  locale: Locale;
  onSelect: (kind: DreamyPromptKind) => void;
  chipClassName?: string;
}

/** Quick-question buttons shown above the Ask Dreamy input. */
export function PromptChips({ locale, onSelect, chipClassName }: PromptChipsProps) {
  return (
    <>
      {CHIP_ORDER.map((kind) => (
        <button
          key={kind}
          type="button"
          onClick={() => onSelect(kind)}
          className={cn(
            "whitespace-nowrap py-1.5 bg-surface-container-lowest border border-hairline text-on-surface text-xs font-semibold rounded-full hover:bg-primary-container hover:text-on-primary-fixed transition shadow-soft cursor-pointer shrink-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none",
            chipClassName
          )}
        >
          {CHIP_LABELS[locale][kind]}
        </button>
      ))}
    </>
  );
}
