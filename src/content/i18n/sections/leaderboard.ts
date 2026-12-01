import type { Locale } from "@/content/schemas";

/** Leaderboard copy that is not already in the shared UI dictionary. */
interface LeaderboardCopy {
  eyebrow: string;
  subtitle: (careerCount: number) => string;
  yourRank: string;
  privateRank: string;
  virtualSalary: string;
  totalXp: string;
}

export const copy: Record<Locale, LeaderboardCopy> = {
  en: {
    eyebrow: "Virtual Salary Ranking · Nebula Tier",
    subtitle: (careerCount) =>
      `Nicknames and virtual monthly salaries (RM) across all ${careerCount} DreamPath career tracks.`,
    yourRank: "Your current rank",
    privateRank: "Private",
    virtualSalary: "Virtual monthly salary",
    totalXp: "Total XP",
  },
  ms: {
    eyebrow: "Kedudukan Gaji Maya · Tahap Nebula",
    subtitle: (careerCount) =>
      `Nama panggilan dan gaji bulanan maya (RM) merentas semua ${careerCount} laluan kerjaya DreamPath.`,
    yourRank: "Kedudukan semasa anda",
    privateRank: "Peribadi",
    virtualSalary: "Gaji bulanan maya",
    totalXp: "Jumlah XP",
  },
};
