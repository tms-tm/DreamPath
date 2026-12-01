"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { copy } from "@/content/i18n/sections/shell";
import { chooseTheme, isDark } from "@/features/settings/theme";
import { useSettingsStore } from "@/features/settings/useSettingsStore";
import { useHydrated } from "@/lib/useHydrated";
import { useLocale } from "@/lib/useLocale";

/** One-tap switch between the light and dark themes. Settings also offers "match device". */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const t = copy[locale];
  const choice = useSettingsStore((state) => state.theme);
  const dark = useHydrated() && isDark(choice);
  const Icon = dark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={() => chooseTheme(dark ? "light" : "dark")}
      aria-label={dark ? t.lightTheme : t.darkTheme}
      title={dark ? t.lightTheme : t.darkTheme}
      className={`w-9 h-9 rounded-full border border-hairline bg-surface-container-lowest hover:bg-surface-container-low items-center justify-center text-on-surface-variant transition-colors cursor-pointer ${className}`}
    >
      <Icon key={String(dark)} className="w-4 h-4 animate-spin-in" aria-hidden="true" />
    </button>
  );
}
