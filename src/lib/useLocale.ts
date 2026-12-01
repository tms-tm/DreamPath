import type { Locale } from "@/content/schemas";
import { useSettingsStore } from "@/features/settings/useSettingsStore";
import { useHydrated } from "@/lib/useHydrated";

/** The student's saved language. English during server rendering and hydration. */
export function useLocale(): Locale {
  const saved = useSettingsStore((state) => state.locale);
  return useHydrated() ? saved : "en";
}
