"use client";

import { useSearchParams } from "next/navigation";
import { parseLangOverride, withLang } from "@/features/progression/screenLocale";
import { useLocale } from "@/lib/useLocale";

/**
 * The saved language, unless the address has a `?lang=` override. Reads the search params,
 * so the caller needs a Suspense boundary above it.
 */
export function useScreenLocale() {
  const searchParams = useSearchParams();
  const saved = useLocale();
  const override = parseLangOverride(searchParams.get("lang"));
  return {
    locale: override ?? saved,
    localHref: (href: string) => withLang(href, override),
  };
}
