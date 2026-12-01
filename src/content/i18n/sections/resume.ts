import type { Locale } from "@/content/schemas";
import type { ResumeFields } from "@/content/resume-personas";

interface ResumeCopy {
  title: string;
  subtitle: string;
  back: string;
  print: string;
  reset: string;
  privacy: string;
  sampleNotice: string;
  detailsTitle: string;
  previewTitle: string;
  skillsTitle: string;
  skillsHint: string;
  includeProgress: string;
  fields: Record<keyof ResumeFields, { label: string; placeholder: string }>;
  headings: {
    summary: string;
    education: string;
    career: string;
    skills: string;
    achievements: string;
    activities: string;
    languages: string;
    progress: string;
  };
  namePlaceholder: string;
  progressLine: (lessons: number, quizzes: number, scenarios: number, xp: number) => string;
}

export const copy: Record<Locale, ResumeCopy> = {
  en: {
    title: "Resume Builder",
    subtitle: "Type your details, then print or save your resume as a PDF.",
    back: "Back to Profile",
    print: "Print or save as PDF",
    reset: "Start again",
    privacy:
      "What you type here is never saved or sent anywhere. It disappears when you leave or reload this page, so print it before you go.",
    sampleNotice: "This is a dummy account, so the form is filled with a made-up sample student.",
    detailsTitle: "Your details",
    previewTitle: "Preview",
    skillsTitle: "Skills from DreamPath",
    skillsHint: "Complete lessons, quizzes and scenarios to build skills you can add here.",
    includeProgress: "Show my DreamPath progress",
    fields: {
      name: { label: "Full name", placeholder: "Your name" },
      headline: { label: "Headline", placeholder: "e.g. Form 3 student who loves science" },
      school: { label: "School", placeholder: "Your school" },
      email: { label: "Email", placeholder: "Contact email" },
      phone: { label: "Phone", placeholder: "Contact number" },
      summary: { label: "About me", placeholder: "Two or three sentences about you" },
      education: { label: "Education", placeholder: "e.g. Form 3, 2026" },
      achievements: {
        label: "Achievements (one per line)",
        placeholder: "Awards, projects, roles",
      },
      activities: {
        label: "Activities (one per line)",
        placeholder: "Clubs, sports, volunteering",
      },
      languages: { label: "Languages (one per line)", placeholder: "Bahasa Malaysia\nEnglish" },
    },
    headings: {
      summary: "About me",
      education: "Education",
      career: "Career interest",
      skills: "Skills",
      achievements: "Achievements",
      activities: "Activities",
      languages: "Languages",
      progress: "DreamPath learning",
    },
    namePlaceholder: "Your name",
    progressLine: (lessons, quizzes, scenarios, xp) =>
      `Lessons: ${lessons} · Quizzes: ${quizzes} · Scenarios: ${scenarios} · ${xp} XP`,
  },
  ms: {
    title: "Pembina Resume",
    subtitle: "Taip maklumat anda, kemudian cetak atau simpan resume sebagai PDF.",
    back: "Kembali ke Profil",
    print: "Cetak atau simpan PDF",
    reset: "Mula semula",
    privacy:
      "Apa yang anda taip di sini tidak disimpan atau dihantar ke mana-mana. Ia hilang apabila anda keluar atau muat semula halaman, jadi cetak dahulu.",
    sampleNotice: "Ini akaun contoh, jadi borang diisi dengan pelajar rekaan sebagai contoh.",
    detailsTitle: "Maklumat anda",
    previewTitle: "Pratonton",
    skillsTitle: "Kemahiran daripada DreamPath",
    skillsHint:
      "Selesaikan pelajaran, kuiz dan senario untuk membina kemahiran yang boleh ditambah.",
    includeProgress: "Tunjukkan kemajuan DreamPath saya",
    fields: {
      name: { label: "Nama penuh", placeholder: "Nama anda" },
      headline: {
        label: "Tajuk ringkas",
        placeholder: "cth. Pelajar Tingkatan 3 yang minat sains",
      },
      school: { label: "Sekolah", placeholder: "Sekolah anda" },
      email: { label: "E-mel", placeholder: "E-mel untuk dihubungi" },
      phone: { label: "Telefon", placeholder: "Nombor untuk dihubungi" },
      summary: { label: "Tentang saya", placeholder: "Dua atau tiga ayat tentang diri anda" },
      education: { label: "Pendidikan", placeholder: "cth. Tingkatan 3, 2026" },
      achievements: {
        label: "Pencapaian (satu setiap baris)",
        placeholder: "Anugerah, projek, jawatan",
      },
      activities: {
        label: "Aktiviti (satu setiap baris)",
        placeholder: "Kelab, sukan, sukarelawan",
      },
      languages: {
        label: "Bahasa (satu setiap baris)",
        placeholder: "Bahasa Malaysia\nBahasa Inggeris",
      },
    },
    headings: {
      summary: "Tentang saya",
      education: "Pendidikan",
      career: "Minat kerjaya",
      skills: "Kemahiran",
      achievements: "Pencapaian",
      activities: "Aktiviti",
      languages: "Bahasa",
      progress: "Pembelajaran DreamPath",
    },
    namePlaceholder: "Nama anda",
    progressLine: (lessons, quizzes, scenarios, xp) =>
      `Pelajaran: ${lessons} · Kuiz: ${quizzes} · Senario: ${scenarios} · ${xp} XP`,
  },
};
