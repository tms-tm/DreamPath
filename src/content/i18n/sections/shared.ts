import type { FormLevel } from "@/content/formLevels";
import type { Locale, SubjectId } from "@/content/schemas";
import type { SkillId } from "@/types/career";

/** Labels used by more than one screen. Stored values stay in English; only the display changes. */
interface SharedCopy {
  subjects: Record<SubjectId, string>;
  skills: Record<SkillId, string>;
  formLevels: Record<FormLevel, string>;
  estimatedMy: string;
  source: string;
  perMonth: string;
  level: string;
}

export const copy: Record<Locale, SharedCopy> = {
  en: {
    subjects: {
      Mathematics: "Mathematics",
      Science: "Science",
      "Computing & Tech": "Computing & Tech",
      Languages: "Languages",
      "Art & Design": "Art & Design",
      "Business & Economics": "Business & Economics",
    },
    skills: {
      "html-css": "HTML & CSS",
      javascript: "JavaScript",
      "problem-solving": "Problem Solving",
      communication: "Communication",
      accessibility: "Accessibility",
    },
    formLevels: {
      "Form 1": "Form 1",
      "Form 2": "Form 2",
      "Form 3": "Form 3",
      "Form 4": "Form 4",
      "Form 5": "Form 5",
    },
    estimatedMy: "Estimated (MY)",
    source: "Source",
    perMonth: "/mo",
    level: "Lv.",
  },
  ms: {
    subjects: {
      Mathematics: "Matematik",
      Science: "Sains",
      "Computing & Tech": "Pengkomputeran & Teknologi",
      Languages: "Bahasa",
      "Art & Design": "Seni & Reka Bentuk",
      "Business & Economics": "Perniagaan & Ekonomi",
    },
    skills: {
      "html-css": "HTML & CSS",
      javascript: "JavaScript",
      "problem-solving": "Penyelesaian Masalah",
      communication: "Komunikasi",
      accessibility: "Kebolehcapaian",
    },
    formLevels: {
      "Form 1": "Tingkatan 1",
      "Form 2": "Tingkatan 2",
      "Form 3": "Tingkatan 3",
      "Form 4": "Tingkatan 4",
      "Form 5": "Tingkatan 5",
    },
    estimatedMy: "Anggaran (MY)",
    source: "Sumber",
    perMonth: "/bln",
    level: "Thp.",
  },
};
