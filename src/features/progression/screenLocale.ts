import type { Locale } from "@/content/schemas";

/** The language asked for by `?lang=`, or null when the saved language should be used. */
export function parseLangOverride(value: string | null): Locale | null {
  return value === "en" || value === "ms" ? value : null;
}

/** Keeps a `?lang=` override when moving to another screen. */
export function withLang(href: string, override: Locale | null): string {
  if (!override) return href;
  return `${href}${href.includes("?") ? "&" : "?"}lang=${override}`;
}
