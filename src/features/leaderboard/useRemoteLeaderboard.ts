"use client";

import { useEffect, useState } from "react";
import type { LeaderboardEntry } from "@/data/leaderboard";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

/** The public leaderboard from Supabase, or null when there is none to show. */
export function useRemoteLeaderboard(refreshKey: boolean): LeaderboardEntry[] | null {
  const [entries, setEntries] = useState<LeaderboardEntry[] | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    let active = true;
    supabase
      .from("public_leaderboard")
      .select("username, avatar_char, total_xp, simulated_salary, active_career_id")
      .order("total_xp", { ascending: false })
      .limit(50)
      .then(({ data, error }) => {
        if (!active || error || !data || data.length === 0) return;
        setEntries(
          data.map((row) => ({
            username: row.username,
            avatarChar: row.avatar_char,
            totalXp: row.total_xp,
            simulatedSalary: row.simulated_salary,
            activeCareerId: row.active_career_id,
          }))
        );
      });

    return () => {
      active = false;
    };
  }, [refreshKey]);

  return entries;
}
