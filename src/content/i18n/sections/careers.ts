import type { Locale } from "@/content/schemas";

/** Explore Careers list and career detail pages. */
interface CareersCopy {
  listHint: string;
  yourCareer: string;
  readMore: string;
  backToCareers: string;
  makeMyCareer: string;
  isMyCareer: string;
  atAGlance: string;
  salaryOverTime: string;
  pathwayTitle: string;
  pathwayHint: string;
  steps: { spm: string; preU: string; degree: string; universities: string };
  practiceTitle: string;
  practiceHint: string;
  notFound: string;
}

export const copy: Record<Locale, CareersCopy> = {
  en: {
    listHint: "Tap a career to read about it in full.",
    yourCareer: "Your career",
    readMore: "Read more",
    backToCareers: "Return to Careers Page",
    makeMyCareer: "Make this my career",
    isMyCareer: "This is your career",
    atAGlance: "At a glance",
    salaryOverTime: "How pay grows",
    pathwayTitle: "Your path to this career",
    pathwayHint: "The usual steps from secondary school in Malaysia.",
    steps: {
      spm: "Key SPM subjects",
      preU: "After SPM",
      degree: "Degree",
      universities: "Where to study",
    },
    practiceTitle: "Try it out",
    practiceHint: "Get a feel for the work with a lesson, a quiz and a workplace scenario.",
    notFound: "We could not find that career.",
  },
  ms: {
    listHint: "Ketik kerjaya untuk membaca maklumat penuhnya.",
    yourCareer: "Kerjaya anda",
    readMore: "Baca lagi",
    backToCareers: "Kembali ke Halaman Kerjaya",
    makeMyCareer: "Jadikan kerjaya saya",
    isMyCareer: "Ini kerjaya anda",
    atAGlance: "Sepintas lalu",
    salaryOverTime: "Bagaimana gaji meningkat",
    pathwayTitle: "Laluan anda ke kerjaya ini",
    pathwayHint: "Langkah biasa dari sekolah menengah di Malaysia.",
    steps: {
      spm: "Subjek SPM utama",
      preU: "Selepas SPM",
      degree: "Ijazah",
      universities: "Tempat belajar",
    },
    practiceTitle: "Cuba sendiri",
    practiceHint: "Rasai kerjanya melalui pelajaran, kuiz dan senario tempat kerja.",
    notFound: "Kami tidak menemui kerjaya itu.",
  },
};
