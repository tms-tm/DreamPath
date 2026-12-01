export interface LeaderboardEntry {
  username: string;
  avatarChar: string;
  totalXp: number;
  simulatedSalary: number;
  activeCareerId: string;
  isCurrentUser?: boolean;
}

export const LEADERBOARD_ENTRIES: LeaderboardEntry[] = [
  {
    username: "@pixel_aiman",
    avatarChar: "A",
    totalXp: 1420,
    simulatedSalary: 3250,
    activeCareerId: "software-cloud-engineer",
  },
  {
    username: "@nurul_fin",
    avatarChar: "N",
    totalXp: 1310,
    simulatedSalary: 2980,
    activeCareerId: "islamic-fintech-specialist",
  },
  {
    username: "@nurse_farah",
    avatarChar: "F",
    totalXp: 1240,
    simulatedSalary: 3420,
    activeCareerId: "healthcare-nursing",
  },
  {
    username: "@data_mei",
    avatarChar: "M",
    totalXp: 1080,
    simulatedSalary: 2680,
    activeCareerId: "data-analytics-bi",
  },
  {
    username: "@chain_danial",
    avatarChar: "D",
    totalXp: 960,
    simulatedSalary: 2410,
    activeCareerId: "supply-chain-logistics",
  },
  {
    username: "@cyber_syafiq",
    avatarChar: "S",
    totalXp: 840,
    simulatedSalary: 2390,
    activeCareerId: "cybersecurity-analyst",
  },
  {
    username: "@ai_kavita",
    avatarChar: "K",
    totalXp: 760,
    simulatedSalary: 2210,
    activeCareerId: "ai-data-scientist",
  },
  {
    username: "@chip_hariz",
    avatarChar: "H",
    totalXp: 680,
    simulatedSalary: 2540,
    activeCareerId: "semiconductor-engineer",
  },
];
