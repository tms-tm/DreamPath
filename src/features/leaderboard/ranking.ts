import type { LeaderboardEntry } from "@/data/leaderboard";

export interface RankingInput {
  /** Rows from Supabase, or null when only the built-in sample players are available. */
  remoteEntries: LeaderboardEntry[] | null;
  sampleEntries: LeaderboardEntry[];
  student: LeaderboardEntry;
  optedIn: boolean;
  careerId: string;
}

/**
 * Highest XP first. With sample data the student's own row is always shown (on this device only);
 * with real data it appears only after opting in. A careerId of "all" keeps every career.
 */
export function rankEntries({
  remoteEntries,
  sampleEntries,
  student,
  optedIn,
  careerId,
}: RankingInput): LeaderboardEntry[] {
  // Nicknames are not unique, so the career and XP must match too.
  const isOwnRow = (entry: LeaderboardEntry) =>
    optedIn &&
    entry.username === student.username &&
    entry.activeCareerId === student.activeCareerId &&
    entry.totalXp === student.totalXp;
  const rows = (remoteEntries ?? sampleEntries).map((entry) =>
    isOwnRow(entry) ? { ...entry, isCurrentUser: true } : entry
  );
  const listed = rows.some((entry) => entry.isCurrentUser);

  if (!listed && (optedIn || !remoteEntries)) {
    rows.push({ ...student, isCurrentUser: true });
  }

  return rows
    .filter((entry) => careerId === "all" || entry.activeCareerId === careerId)
    .sort((a, b) => b.totalXp - a.totalXp);
}
