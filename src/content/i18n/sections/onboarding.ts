import type { Locale } from "@/content/schemas";
import type { AuthErrorCode } from "@/features/auth/authActions";

type FormErrorCode = "missing_credentials" | "missing_nickname";

export type OnboardingErrorCode = AuthErrorCode | FormErrorCode;

interface OnboardingCopy {
  shell: {
    tierStep: (step: number, total: number) => string;
    stepProgress: (step: number, total: number) => string;
  };
  entry: {
    title: string;
    subtitle: string;
    registerTab: string;
    signInTab: string;
    nicknameLabel: string;
    nicknamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    consent: string;
    continue: string;
    signIn: string;
    demoStudent: string;
    pleaseWait: string;
    privacyNote: string;
    defaultNickname: string;
  };
  errors: Record<OnboardingErrorCode, string>;
  profile: {
    title: string;
    subtitle: string;
    formLevelHeading: string;
    subjectsHeading: string;
    selectedCount: (count: number, max: number) => string;
    back: string;
    continue: string;
  };
  invite: {
    title: string;
    subtitle: string;
    intro: string;
    durationTitle: string;
    durationText: string;
    matchesTitle: string;
    matchesText: (careerCount: number) => string;
    switchTitle: string;
    switchText: string;
    skip: string;
    start: string;
    devShortcut: string;
  };
  quiz: {
    title: string;
    questionOf: (current: number, total: number) => string;
    progress: string;
    progressLabel: string;
    back: string;
    next: string;
    seeMatches: string;
  };
  results: {
    title: string;
    subtitle: string;
    bestMatch: string;
    otherMatch: (rank: number) => string;
    matchPercent: (percent: number) => string;
    choose: string;
    retake: string;
    needQuiz: string;
  };
  confirm: {
    title: string;
    subtitle: string;
    selectedTrack: string;
    back: string;
    goBackChange: string;
    launch: string;
  };
}

export const copy: Record<Locale, OnboardingCopy> = {
  en: {
    shell: {
      tierStep: (step, total) => `Nebula Tier (Form 1–3) · Step ${step} of ${total}`,
      stepProgress: (step, total) => `Step ${step} of ${total}`,
    },
    entry: {
      title: "Welcome to DreamPath",
      subtitle: "Sign in, create a student account, or jump right in as Demo Student.",
      registerTab: "Create Account",
      signInTab: "Sign In",
      nicknameLabel: "Nickname",
      nicknamePlaceholder: "e.g. Aiman_H",
      emailLabel: "Email",
      emailPlaceholder: "student@example.com",
      passwordLabel: "Password",
      passwordPlaceholder: "At least 6 characters",
      consent: "I confirm I have my parent or guardian's permission to use DreamPath.",
      continue: "Continue",
      signIn: "Sign In",
      demoStudent: "Continue as Demo Student",
      pleaseWait: "Please wait...",
      privacyNote:
        "We only ask for a nickname, your email, a password and your learning choices — we never save your real name or school.",
      defaultNickname: "Student",
    },
    errors: {
      missing_credentials: "Please enter a valid email and a password of at least 6 characters.",
      missing_nickname: "Please choose a nickname.",
      consent_required: "Parent or guardian permission is required to create an account.",
      invalid_credentials: "Wrong email or password. Please try again.",
      email_in_use: "This email already has an account. Try signing in instead.",
      invalid_email: "This email address cannot be used. Please check it.",
      weak_password: "This password is too easy to guess. Please choose a stronger one.",
      confirm_email: "Check your email and confirm your account, then sign in.",
      rate_limited: "Too many tries. Please wait a few minutes and try again.",
      signup_disabled: "New accounts are closed for now. Please ask your teacher for help.",
      setup_failed: "We couldn't finish setting up your account. Please ask your teacher for help.",
      network: "We couldn't connect. Check your internet and try again.",
      unknown: "Something went wrong. Please try again.",
    },
    profile: {
      title: "Your Academic Profile",
      subtitle: "Choose your Form level (ages 13–15) and 2 to 3 favourite subjects.",
      formLevelHeading: "1. Current Form Level",
      subjectsHeading: "2. Favourite Subjects (Pick 2–3)",
      selectedCount: (count, max) => `${count} / ${max} selected`,
      back: "Back",
      continue: "Continue",
    },
    invite: {
      title: "Discover Your Career Match",
      subtitle: "Answer 8 quick questions to see which Malaysian career tracks fit your strengths.",
      intro:
        "We'll combine your favourite subjects with 8 quick scenario questions to rank your top 3 matches.",
      durationTitle: "2 Minutes",
      durationText: "8 short scenario questions",
      matchesTitle: "Top 3 Matches",
      matchesText: (careerCount) => `Chosen from ${careerCount} Malaysian careers`,
      switchTitle: "Switch Anytime",
      switchText: "Retake or change in Profile",
      skip: "Skip to Dashboard",
      start: "Start Personality Quiz",
      devShortcut: "Dev: Jump to Step 3 Quiz",
    },
    quiz: {
      title: "Personality & Interests Quiz",
      questionOf: (current, total) => `Question ${current} of ${total}`,
      progress: "Progress",
      progressLabel: "Onboarding quiz progress",
      back: "Back",
      next: "Next",
      seeMatches: "See My Matches",
    },
    results: {
      title: "Your Top 3 Career Matches",
      subtitle: "Ranked from your favourite subjects and quiz answers.",
      bestMatch: "#1 Best Match",
      otherMatch: (rank) => `#${rank} Match`,
      matchPercent: (percent) => `${percent}% Match`,
      choose: "Choose This Career",
      retake: "Retake the quiz",
      needQuiz: "Answer the quiz first to see your matches.",
    },
    confirm: {
      title: "Are you sure?",
      subtitle: "Check your chosen career before opening your dashboard.",
      selectedTrack: "Selected Career Track",
      back: "Back",
      goBackChange: "Go Back & Change",
      launch: "Yes, Launch My Dashboard",
    },
  },
  ms: {
    shell: {
      tierStep: (step, total) => `Tahap Nebula (Tingkatan 1–3) · Langkah ${step} daripada ${total}`,
      stepProgress: (step, total) => `Langkah ${step} daripada ${total}`,
    },
    entry: {
      title: "Selamat Datang ke DreamPath",
      subtitle: "Log masuk, daftar akaun pelajar, atau terus cuba sebagai Pelajar Demo.",
      registerTab: "Daftar Akaun",
      signInTab: "Log Masuk",
      nicknameLabel: "Nama Panggilan",
      nicknamePlaceholder: "cth. Aiman_H",
      emailLabel: "E-mel",
      emailPlaceholder: "pelajar@example.com",
      passwordLabel: "Kata Laluan",
      passwordPlaceholder: "Sekurang-kurangnya 6 aksara",
      consent:
        "Saya mengesahkan bahawa saya mendapat kebenaran ibu bapa atau penjaga untuk menggunakan DreamPath.",
      continue: "Teruskan",
      signIn: "Log Masuk",
      demoStudent: "Teruskan sebagai Pelajar Demo",
      pleaseWait: "Sila tunggu...",
      privacyNote:
        "Kami hanya meminta nama panggilan, e-mel, kata laluan dan pilihan pembelajaran anda — kami tidak menyimpan nama sebenar atau sekolah anda.",
      defaultNickname: "Pelajar",
    },
    errors: {
      missing_credentials:
        "Sila masukkan e-mel yang sah dan kata laluan sekurang-kurangnya 6 aksara.",
      missing_nickname: "Sila pilih nama panggilan.",
      consent_required: "Kebenaran ibu bapa atau penjaga diperlukan untuk mendaftar akaun.",
      invalid_credentials: "E-mel atau kata laluan salah. Sila cuba lagi.",
      email_in_use: "E-mel ini sudah mempunyai akaun. Cuba log masuk.",
      invalid_email: "Alamat e-mel ini tidak boleh digunakan. Sila semak semula.",
      weak_password: "Kata laluan ini terlalu mudah diteka. Sila pilih yang lebih kukuh.",
      confirm_email: "Semak e-mel anda dan sahkan akaun, kemudian log masuk.",
      rate_limited: "Terlalu banyak percubaan. Sila tunggu beberapa minit dan cuba lagi.",
      signup_disabled: "Pendaftaran akaun baharu ditutup buat masa ini. Sila minta bantuan guru.",
      setup_failed: "Kami tidak dapat menyiapkan akaun anda. Sila minta bantuan guru.",
      network: "Tidak dapat disambungkan. Semak internet anda dan cuba lagi.",
      unknown: "Berlaku masalah. Sila cuba lagi.",
    },
    profile: {
      title: "Profil Akademik Anda",
      subtitle: "Pilih Tingkatan anda (umur 13–15) dan 2 hingga 3 subjek kegemaran.",
      formLevelHeading: "1. Tingkatan Sekarang",
      subjectsHeading: "2. Subjek Kegemaran (Pilih 2–3)",
      selectedCount: (count, max) => `${count} / ${max} dipilih`,
      back: "Kembali",
      continue: "Teruskan",
    },
    invite: {
      title: "Temui Padanan Kerjaya Anda",
      subtitle:
        "Jawab 8 soalan ringkas untuk melihat laluan kerjaya di Malaysia yang sesuai dengan kekuatan anda.",
      intro:
        "Kami akan gabungkan subjek kegemaran anda dengan 8 soalan situasi ringkas untuk menyusun 3 padanan terbaik anda.",
      durationTitle: "2 Minit",
      durationText: "8 soalan situasi yang pendek",
      matchesTitle: "3 Padanan Terbaik",
      matchesText: (careerCount) => `Dipilih daripada ${careerCount} kerjaya di Malaysia`,
      switchTitle: "Tukar Bila-bila Masa",
      switchText: "Ambil semula atau tukar di Profil",
      skip: "Langkau ke Papan Pemuka",
      start: "Mulakan Kuiz Personaliti",
      devShortcut: "Dev: Lompat ke Kuiz Langkah 3",
    },
    quiz: {
      title: "Kuiz Personaliti & Minat",
      questionOf: (current, total) => `Soalan ${current} daripada ${total}`,
      progress: "Kemajuan",
      progressLabel: "Kemajuan kuiz permulaan",
      back: "Kembali",
      next: "Seterusnya",
      seeMatches: "Lihat Padanan Saya",
    },
    results: {
      title: "3 Padanan Kerjaya Terbaik Anda",
      subtitle: "Disusun mengikut subjek kegemaran dan jawapan kuiz anda.",
      bestMatch: "#1 Padanan Terbaik",
      otherMatch: (rank) => `Padanan #${rank}`,
      matchPercent: (percent) => `${percent}% Padan`,
      choose: "Pilih Kerjaya Ini",
      retake: "Ambil semula kuiz",
      needQuiz: "Jawab kuiz dahulu untuk melihat padanan anda.",
    },
    confirm: {
      title: "Anda pasti?",
      subtitle: "Semak kerjaya pilihan anda sebelum membuka papan pemuka.",
      selectedTrack: "Laluan Kerjaya Dipilih",
      back: "Kembali",
      goBackChange: "Kembali & Tukar",
      launch: "Ya, Buka Papan Pemuka Saya",
    },
  },
};
