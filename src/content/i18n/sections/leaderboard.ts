import type { Locale } from "@/content/schemas";

/** Leaderboard copy that is not already in the shared UI dictionary. */
interface LeaderboardCopy {
  eyebrow: string;
  subtitle: (careerCount: number) => string;
  sampleNote: string;
  liveNote: string;
  privateNote: string;
  yourRank: string;
  privateRank: string;
  notInList: string;
  virtualSalary: string;
  totalXp: string;
  filterLabel: string;
  sampleBadge: string;
  tableLabel: string;
  emptyTitle: string;
  emptyHint: string;
  showAll: string;
}

export const copy: Record<Locale, LeaderboardCopy> = {
  en: {
    eyebrow: "Virtual Salary Ranking · Nebula Tier",
    subtitle: (careerCount) =>
      `Nicknames and virtual monthly salaries (RM) across all ${careerCount} DreamPath career tracks.`,
    sampleNote: "Sample players are dummy accounts made for practice. They are not real students.",
    liveNote:
      "This list includes sample (dummy) accounts and students who chose to join the leaderboard.",
    privateNote: "Your row is only shown on this device. You can join from your Profile.",
    yourRank: "Your current rank",
    privateRank: "Private",
    notInList: "Not in this list",
    virtualSalary: "Virtual monthly salary",
    totalXp: "Total XP",
    filterLabel: "Filter by career",
    sampleBadge: "Sample",
    tableLabel: "Leaderboard ranking",
    emptyTitle: "No other players in this career yet",
    emptyHint: "Choose another career, or see everyone.",
    showAll: "Show all careers",
  },
  ms: {
    eyebrow: "Kedudukan Gaji Maya · Tahap Nebula",
    subtitle: (careerCount) =>
      `Nama panggilan dan gaji bulanan maya (RM) merentas semua ${careerCount} laluan kerjaya DreamPath.`,
    sampleNote:
      "Pemain contoh ialah akaun olok-olok yang dibuat untuk latihan. Mereka bukan pelajar sebenar.",
    liveNote:
      "Senarai ini merangkumi akaun contoh (olok-olok) dan pelajar yang memilih untuk menyertai papan pendahulu.",
    privateNote:
      "Baris anda hanya dipaparkan pada peranti ini. Anda boleh menyertai melalui halaman Profil.",
    yourRank: "Kedudukan semasa anda",
    privateRank: "Peribadi",
    notInList: "Tiada dalam senarai ini",
    virtualSalary: "Gaji bulanan maya",
    totalXp: "Jumlah XP",
    filterLabel: "Tapis mengikut kerjaya",
    sampleBadge: "Contoh",
    tableLabel: "Senarai kedudukan",
    emptyTitle: "Belum ada pemain lain dalam kerjaya ini",
    emptyHint: "Pilih kerjaya lain, atau lihat semua pemain.",
    showAll: "Papar semua kerjaya",
  },
};
