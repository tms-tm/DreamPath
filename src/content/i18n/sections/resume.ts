import type { Locale } from "@/content/schemas";
import type { ResumeFields } from "@/content/resume-personas";

interface ResumeCopy {
  autoSynced: string;
  personalDetails: string;
  photoChange: string;
  photoHint: string;
  showOnResume: string;
  contactOptional: string;
  educationCard: string;
  programme: string;
  graduationYear: string;
  fromDreamPath: string;
  technicalSkills: string;
  softSkills: string;
  addSkill: string;
  addAnother: string;
  remove: string;
  newEntry: string;
  detail: string;
  paperSize: string;
  livePreview: string;
  zoomOut: string;
  zoomIn: string;
  expected: string;
  suggest: string;
  levels: string[];
  languageLevels: string[];
  suggestedSummary: (career: string) => string;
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
    autoSynced: "Auto-Synced",
    personalDetails: "Personal Details",
    photoChange: "Change photo",
    photoHint: "JPG or PNG, school-appropriate.",
    showOnResume: "Show on resume",
    contactOptional: "Contact (optional)",
    educationCard: "Education",
    programme: "Programme or Stream",
    graduationYear: "Graduation Year",
    fromDreamPath: "From DreamPath",
    technicalSkills: "Technical Skills",
    softSkills: "Soft Skills",
    addSkill: "Add a skill",
    addAnother: "Add another",
    remove: "Remove",
    newEntry: "Name",
    detail: "Role or year",
    paperSize: "Paper size: A4",
    livePreview: "Live PDF Preview",
    zoomOut: "Zoom out",
    zoomIn: "Zoom in",
    expected: "Expected",
    suggest: "Suggest a summary",
    levels: ["Beginner", "Basic", "Intermediate", "Advanced", "Expert"],
    languageLevels: ["Basic", "Conversational", "Proficient", "Fluent", "Native"],
    suggestedSummary: (career) =>
      `Curious student exploring a future in ${career}. I enjoy learning new skills and working with others.`,
    title: "Resume Builder",
    subtitle: "Fill in your details. Your DreamPath skills are added for you.",
    back: "Back to Profile",
    print: "Download Resume (PDF)",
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
      location: { label: "Town", placeholder: "Town or city" },
      summary: { label: "About me", placeholder: "Two or three sentences about you" },
      education: { label: "Education", placeholder: "e.g. Form 3, 2026" },
      gradYear: { label: "Graduation Year", placeholder: "e.g. 2028" },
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
    autoSynced: "Disegerakkan",
    personalDetails: "Maklumat Peribadi",
    photoChange: "Tukar gambar",
    photoHint: "JPG atau PNG, sesuai untuk sekolah.",
    showOnResume: "Tunjuk pada resume",
    contactOptional: "Hubungan (pilihan)",
    educationCard: "Pendidikan",
    programme: "Program atau Aliran",
    graduationYear: "Tahun Tamat",
    fromDreamPath: "Daripada DreamPath",
    technicalSkills: "Kemahiran Teknikal",
    softSkills: "Kemahiran Insaniah",
    addSkill: "Tambah kemahiran",
    addAnother: "Tambah lagi",
    remove: "Buang",
    newEntry: "Nama",
    detail: "Peranan atau tahun",
    paperSize: "Saiz kertas: A4",
    livePreview: "Pratonton PDF",
    zoomOut: "Kecilkan",
    zoomIn: "Besarkan",
    expected: "Dijangka",
    suggest: "Cadangkan ringkasan",
    levels: ["Permulaan", "Asas", "Pertengahan", "Mahir", "Pakar"],
    languageLevels: ["Asas", "Perbualan", "Cekap", "Fasih", "Ibunda"],
    suggestedSummary: (career) =>
      `Pelajar yang ingin tahu dan meneroka masa depan dalam ${career}. Saya suka belajar kemahiran baharu dan bekerjasama.`,
    title: "Pembina Resume",
    subtitle: "Isi maklumat anda. Kemahiran DreamPath anda ditambah secara automatik.",
    back: "Kembali ke Profil",
    print: "Muat Turun Resume (PDF)",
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
      location: { label: "Bandar", placeholder: "Bandar atau pekan" },
      summary: { label: "Tentang saya", placeholder: "Dua atau tiga ayat tentang diri anda" },
      education: { label: "Pendidikan", placeholder: "cth. Tingkatan 3, 2026" },
      gradYear: { label: "Tahun Tamat", placeholder: "cth. 2028" },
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
