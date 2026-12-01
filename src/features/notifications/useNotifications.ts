import { useMemo } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { buildNotifications } from "@/features/notifications/logic";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useProgressionStore } from "@/features/progression/useProgressionStore";
import { useHydrated } from "@/lib/useHydrated";

interface ReadState {
  readIds: string[];
  markRead: (ids: string[]) => void;
}

/** Only the ids of read notifications are saved, in this browser. */
export const useReadStore = create<ReadState>()(
  persist(
    (set) => ({
      readIds: [],
      markRead: (ids) => set((state) => ({ readIds: [...new Set([...state.readIds, ...ids])] })),
    }),
    { name: "dreampath-notifications", storage: createJSONStorage(() => localStorage) }
  )
);

export function useNotifications() {
  const careerId = useProfileStore((state) => state.activeCareerId);
  const totalXp = useProgressionStore((state) => state.totalXp);
  const completedActivityIds = useProgressionStore((state) => state.completedActivityIds);
  const completedQuests = useProgressionStore((state) => state.completedQuests);
  const readIds = useReadStore((state) => state.readIds);
  const markRead = useReadStore((state) => state.markRead);
  const hydrated = useHydrated();

  const items = useMemo(() => {
    // Progress lives in the browser, so there is nothing to show during server rendering.
    if (!hydrated) return [];
    return buildNotifications({
      careerId,
      totalXp,
      completedActivityIds,
      completedQuests,
    }).map((item) => ({ ...item, unread: !readIds.includes(item.id) }));
  }, [hydrated, careerId, totalXp, completedActivityIds, completedQuests, readIds]);

  return { items, markRead };
}

export function useUnreadNotificationCount(): number {
  return useNotifications().items.filter((item) => item.unread).length;
}
