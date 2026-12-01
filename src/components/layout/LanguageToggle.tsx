"use client";

import React from "react";
import { Button } from "@/components/ui";
import type { Locale } from "@/content/schemas";
import { syncProfileToSupabase } from "@/features/progression/sync";
import { useSettingsStore } from "@/features/settings/useSettingsStore";
import { useLocale } from "@/lib/useLocale";

const OPTIONS: { locale: Locale; short: string; name: string }[] = [
  { locale: "en", short: "EN", name: "English" },
  { locale: "ms", short: "BM", name: "Bahasa Malaysia" },
];

export function LanguageToggle({ fullNames = false }: { fullNames?: boolean }) {
  const locale = useLocale();
  const setLocale = useSettingsStore((state) => state.setLocale);

  const choose = (next: Locale) => {
    setLocale(next);
    void syncProfileToSupabase({ locale: next });
  };

  return (
    <div
      className={`flex flex-wrap items-center ${fullNames ? "gap-2" : "gap-1"}`}
      role="group"
      aria-label="Language / Bahasa"
    >
      {OPTIONS.map((option) => (
        <Button
          key={option.locale}
          size="sm"
          variant={locale === option.locale ? "primary" : "secondary"}
          aria-pressed={locale === option.locale}
          aria-label={option.name}
          onClick={() => choose(option.locale)}
        >
          {fullNames ? option.name : option.short}
        </Button>
      ))}
    </div>
  );
}
