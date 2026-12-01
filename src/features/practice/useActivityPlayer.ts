"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { selectActivity } from "@/features/practice/logic";
import { useProgressionStore } from "@/features/progression/useProgressionStore";
import { useScreenLocale } from "@/features/progression/useScreenLocale";
import { useHydrated } from "@/lib/useHydrated";

/**
 * Shared set-up for the three players: language, the activities of the shown career, and the
 * selected one. A pick only counts for the career and link it was made in, so switching career
 * never leaves an old activity on screen. Callers key their session by the activity id.
 */
export function useActivityPlayer<T extends { id: string }>(
  getByCareer: (careerId: string) => T[],
  allActivities: T[]
) {
  const searchParams = useSearchParams();
  const activeCareerId = useProgressionStore((state) => state.profile.activeCareerId);
  const screen = useScreenLocale();
  const hydrated = useHydrated();

  const careerId = searchParams.get("career") || activeCareerId;
  const requestedId = searchParams.get("id");
  const forCareer = getByCareer(careerId);
  const activities = forCareer.length > 0 ? forCareer : allActivities;

  const context = `${careerId}:${requestedId ?? ""}`;
  const [pick, setPick] = useState<{ context: string; id: string } | null>(null);
  if (pick && pick.context !== context) setPick(null);

  const activity = selectActivity(activities, pick?.context === context ? pick.id : requestedId);

  return {
    ...screen,
    hydrated,
    activities,
    activity,
    select: (id: string) => setPick({ context, id }),
  };
}
