import type { Locale } from "@/content/schemas";

/** Everything a student can type into the Resume Builder. */
export interface ResumeFields {
  name: string;
  headline: string;
  school: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  education: string;
  gradYear: string;
  achievements: string;
  activities: string;
  languages: string;
}

export type PersonaId = "demo" | "form1" | "form2" | "form3";

/** Dummy accounts created by supabase/seed.ts. Matched by the part before "@". */
export const PERSONA_EMAILS: Record<string, PersonaId> = {
  "demo.student@dreampath.example": "demo",
  "tester.form1@dreampath.example": "form1",
  "tester.form2@dreampath.example": "form2",
  "tester.form3@dreampath.example": "form3",
};

/**
 * Made-up people for the dummy accounts only. No real student, school or phone number.
 * Keep the school names and contact details obviously fictional.
 */
export const RESUME_PERSONAS: Record<PersonaId, Record<Locale, ResumeFields>> = {
  demo: {
    en: {
      name: "Aiman Demo",
      headline: "Form 2 student exploring software and cloud careers",
      school: "SMK Contoh DreamPath (sample school)",
      email: "demo.student@dreampath.example",
      phone: "000-000 0000",
      location: "Kuala Lumpur, Malaysia",
      summary:
        "Curious student who enjoys solving problems and building small projects. Learning how technology can help people in my community.",
      education: "Form 2, lower secondary (2026)",
      gradYear: "2029",
      achievements: "Built a simple quiz web page for a class project\nClass prefect, 2026",
      activities: "Computer Club member\nBadminton",
      languages: "Bahasa Malaysia\nEnglish",
    },
    ms: {
      name: "Aiman Demo",
      headline: "Pelajar Tingkatan 2 yang meneroka kerjaya perisian dan awan",
      school: "SMK Contoh DreamPath (sekolah contoh)",
      email: "demo.student@dreampath.example",
      phone: "000-000 0000",
      location: "Kuala Lumpur, Malaysia",
      summary:
        "Pelajar yang suka menyelesaikan masalah dan membina projek kecil. Sedang belajar bagaimana teknologi boleh membantu komuniti saya.",
      education: "Tingkatan 2, menengah rendah (2026)",
      gradYear: "2029",
      achievements: "Membina laman web kuiz ringkas untuk projek kelas\nPengawas kelas, 2026",
      activities: "Ahli Kelab Komputer\nBadminton",
      languages: "Bahasa Malaysia\nBahasa Inggeris",
    },
  },
  form1: {
    en: {
      name: "Mei Ling Demo",
      headline: "Form 1 student interested in healthcare",
      school: "SMK Contoh DreamPath (sample school)",
      email: "tester.form1@dreampath.example",
      phone: "000-000 0001",
      location: "Kuala Lumpur, Malaysia",
      summary:
        "Caring student who likes Science and helping others. Keen to learn how nurses look after patients.",
      education: "Form 1, lower secondary (2026)",
      gradYear: "2030",
      achievements: "Completed a basic first aid awareness talk\nScience fair participant",
      activities: "Red Crescent Society\nChoir",
      languages: "Bahasa Malaysia\nEnglish\nMandarin",
    },
    ms: {
      name: "Mei Ling Demo",
      headline: "Pelajar Tingkatan 1 yang berminat dalam penjagaan kesihatan",
      school: "SMK Contoh DreamPath (sekolah contoh)",
      email: "tester.form1@dreampath.example",
      phone: "000-000 0001",
      location: "Kuala Lumpur, Malaysia",
      summary:
        "Pelajar prihatin yang suka Sains dan membantu orang lain. Ingin belajar cara jururawat menjaga pesakit.",
      education: "Tingkatan 1, menengah rendah (2026)",
      gradYear: "2030",
      achievements: "Menghadiri ceramah asas pertolongan cemas\nPeserta pesta sains",
      activities: "Persatuan Bulan Sabit Merah\nKoir",
      languages: "Bahasa Malaysia\nBahasa Inggeris\nBahasa Mandarin",
    },
  },
  form2: {
    en: {
      name: "Hariz Demo",
      headline: "Form 2 student who likes coding",
      school: "SMK Contoh DreamPath (sample school)",
      email: "tester.form2@dreampath.example",
      phone: "000-000 0002",
      location: "Kuala Lumpur, Malaysia",
      summary:
        "Enjoys Mathematics and computing, and likes finding out why something does not work.",
      education: "Form 2, lower secondary (2026)",
      gradYear: "2029",
      achievements: "Made a small game in a coding workshop\nMathematics quiz team member",
      activities: "Robotics Club\nFutsal",
      languages: "Bahasa Malaysia\nEnglish",
    },
    ms: {
      name: "Hariz Demo",
      headline: "Pelajar Tingkatan 2 yang suka pengaturcaraan",
      school: "SMK Contoh DreamPath (sekolah contoh)",
      email: "tester.form2@dreampath.example",
      phone: "000-000 0002",
      location: "Kuala Lumpur, Malaysia",
      summary:
        "Gemar Matematik dan pengkomputeran, serta suka mencari punca sesuatu tidak berfungsi.",
      education: "Tingkatan 2, menengah rendah (2026)",
      gradYear: "2029",
      achievements:
        "Menghasilkan permainan kecil dalam bengkel pengaturcaraan\nAhli pasukan kuiz Matematik",
      activities: "Kelab Robotik\nFutsal",
      languages: "Bahasa Malaysia\nBahasa Inggeris",
    },
  },
  form3: {
    en: {
      name: "Kavitha Demo",
      headline: "Form 3 student exploring data and business",
      school: "SMK Contoh DreamPath (sample school)",
      email: "tester.form3@dreampath.example",
      phone: "000-000 0003",
      location: "Kuala Lumpur, Malaysia",
      summary:
        "Organised student who enjoys charts, art and business ideas. Preparing to choose a Form 4 stream.",
      education: "Form 3, lower secondary (2026)",
      gradYear: "2028",
      achievements: "Treasurer for a class fundraising stall\nDesigned posters for school events",
      activities: "Entrepreneur Club\nNetball",
      languages: "Bahasa Malaysia\nEnglish\nTamil",
    },
    ms: {
      name: "Kavitha Demo",
      headline: "Pelajar Tingkatan 3 yang meneroka data dan perniagaan",
      school: "SMK Contoh DreamPath (sekolah contoh)",
      email: "tester.form3@dreampath.example",
      phone: "000-000 0003",
      location: "Kuala Lumpur, Malaysia",
      summary:
        "Pelajar teratur yang suka carta, seni dan idea perniagaan. Sedang bersiap memilih aliran Tingkatan 4.",
      education: "Tingkatan 3, menengah rendah (2026)",
      gradYear: "2028",
      achievements: "Bendahari gerai kutipan dana kelas\nMereka poster untuk acara sekolah",
      activities: "Kelab Usahawan\nBola jaring",
      languages: "Bahasa Malaysia\nBahasa Inggeris\nBahasa Tamil",
    },
  },
};
