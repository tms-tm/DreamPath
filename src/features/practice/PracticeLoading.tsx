"use client";

import { copy } from "@/content/i18n/sections/practice";
import type { Locale } from "@/content/schemas";
import { useLocale } from "@/lib/useLocale";

interface PracticeLoadingProps {
  screen: "hub" | "study" | "quiz" | "scenario";
  /** Set by a screen that already knows its language, including a `?lang=` override. */
  locale?: Locale;
}

export function PracticeLoading({ screen, locale }: PracticeLoadingProps) {
  const savedLocale = useLocale();
  return (
    <div role="status" className="max-w-3xl mx-auto py-8 text-sm text-on-surface-variant">
      {copy[locale ?? savedLocale].loading[screen]}
    </div>
  );
}
