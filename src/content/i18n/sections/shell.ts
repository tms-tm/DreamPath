import type { Locale } from "@/content/schemas";

/** Header, sidebar, mobile navigation and the shared dialog. */
interface ShellCopy {
  greeting: (nickname: string) => string;
  activeCareer: string;
  voiceOn: string;
  voiceOff: string;
  enableVoice: string;
  disableVoice: string;
  voiceEnabled: (nickname: string) => string;
  notifications: string;
  unreadNotifications: (count: number) => string;
  openProfile: string;
  mainNavigation: string;
  mobileNavigation: string;
  tier: string;
  closeDialog: string;
  darkTheme: string;
  lightTheme: string;
  /** Shorter labels that fit the five tabs on a narrow phone. */
  tabs: {
    home: string;
    careers: string;
    practice: string;
    leaderboard: string;
    profile: string;
  };
}

export const copy: Record<Locale, ShellCopy> = {
  en: {
    greeting: (nickname) => `Hi, ${nickname}`,
    activeCareer: "Active career track",
    voiceOn: "Voice assist is on",
    voiceOff: "Voice assist is off",
    enableVoice: "Turn on voice assist",
    disableVoice: "Turn off voice assist",
    voiceEnabled: (nickname) => `Voice assist is on, ${nickname}.`,
    notifications: "Notifications",
    unreadNotifications: (count) => `Notifications, ${count} unread`,
    openProfile: "Open profile",
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
    tier: "Nebula Tier",
    closeDialog: "Close",
    darkTheme: "Switch to dark theme",
    lightTheme: "Switch to light theme",
    tabs: {
      home: "Home",
      careers: "Careers",
      practice: "Practice",
      leaderboard: "Ranking",
      profile: "Profile",
    },
  },
  ms: {
    greeting: (nickname) => `Hai, ${nickname}`,
    activeCareer: "Laluan kerjaya aktif",
    voiceOn: "Bantuan suara dihidupkan",
    voiceOff: "Bantuan suara dimatikan",
    enableVoice: "Hidupkan bantuan suara",
    disableVoice: "Matikan bantuan suara",
    voiceEnabled: (nickname) => `Bantuan suara dihidupkan, ${nickname}.`,
    notifications: "Pemberitahuan",
    unreadNotifications: (count) => `Pemberitahuan, ${count} belum dibaca`,
    openProfile: "Buka profil",
    mainNavigation: "Navigasi utama",
    mobileNavigation: "Navigasi mudah alih",
    tier: "Tahap Nebula",
    closeDialog: "Tutup",
    darkTheme: "Tukar ke tema gelap",
    lightTheme: "Tukar ke tema cerah",
    tabs: {
      home: "Utama",
      careers: "Kerjaya",
      practice: "Latihan",
      leaderboard: "Kedudukan",
      profile: "Profil",
    },
  },
};
