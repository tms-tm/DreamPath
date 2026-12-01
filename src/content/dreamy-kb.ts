import { CAREERS } from "./careers";
import type { CareerContent, DreamyCareerEntry, DreamyUniversityRoute, Locale } from "./schemas";

// Salary, demand, skills, and pathway facts come from the career catalog (careers.ts).
// This file adds only what Ask Dreamy needs on top: question keywords and university routes.

type UniType = DreamyUniversityRoute["uniType"];

const UNIVERSITIES: Record<string, { uniName: string; uniType: UniType }> = {
  um: { uniName: "Universiti Malaya (UM)", uniType: "public" },
  ukm: { uniName: "Universiti Kebangsaan Malaysia (UKM)", uniType: "public" },
  utm: { uniName: "Universiti Teknologi Malaysia (UTM)", uniType: "public" },
  utem: { uniName: "Universiti Teknikal Malaysia Melaka (UTeM)", uniType: "public" },
  uitm: { uniName: "Universiti Teknologi MARA (UiTM)", uniType: "public" },
  uiam: { uniName: "Universiti Islam Antarabangsa Malaysia (UIAM)", uniType: "public" },
  usim: { uniName: "Universiti Sains Islam Malaysia (USIM)", uniType: "public" },
  uum: { uniName: "Universiti Utara Malaysia (UUM)", uniType: "public" },
  mmu: { uniName: "Multimedia University (MMU)", uniType: "private" },
  apu: { uniName: "Asia Pacific University (APU)", uniType: "private" },
  imu: { uniName: "IMU University", uniType: "private" },
  uniten: { uniName: "Universiti Tenaga Nasional (UNITEN)", uniType: "private" },
  sunway: { uniName: "Sunway University", uniType: "private" },
};

interface CareerKnowledge {
  keywords: string[];
  matchReason: Record<Locale, string>;
  unis: string[];
  degree: Record<Locale, { name: string; duration: string }>;
}

const KNOWLEDGE: Record<string, CareerKnowledge> = {
  "semiconductor-engineer": {
    keywords: [
      "semiconductor",
      "semikonduktor",
      "microchip",
      "chips?\\b",
      "cip\\b",
      "electrical",
      "elektrik",
      "electronic",
      "elektronik",
      "ic design",
    ],
    matchReason: {
      en: "Curiosity about physics and careful troubleshooting suit chip and electrical engineering.",
      ms: "Minat terhadap fizik dan penyelesaian masalah yang teliti sesuai dengan kejuruteraan cip dan elektrik.",
    },
    unis: ["um", "mmu"],
    degree: {
      en: { name: "Bachelor's in Electrical & Electronic Engineering", duration: "4 years" },
      ms: { name: "Sarjana Muda Kejuruteraan Elektrik & Elektronik", duration: "4 tahun" },
    },
  },
  "ai-data-scientist": {
    keywords: [
      "ai\\b",
      "artificial intelligence",
      "kecerdasan buatan",
      "machine learning",
      "pembelajaran mesin",
      "data scien",
      "saintis data",
      "sains data",
    ],
    matchReason: {
      en: "Strength in mathematics, patterns, and coding points towards AI and data science.",
      ms: "Kekuatan dalam matematik, corak, dan pengekodan menghala ke bidang AI dan sains data.",
    },
    unis: ["ukm", "apu"],
    degree: {
      en: { name: "Bachelor's in Data Science or Computer Science", duration: "3–4 years" },
      ms: { name: "Sarjana Muda Sains Data atau Sains Komputer", duration: "3–4 tahun" },
    },
  },
  "cybersecurity-analyst": {
    keywords: [
      "cyber",
      "siber",
      "hack",
      "network security",
      "keselamatan rangkaian",
      "information security",
    ],
    matchReason: {
      en: "A sharp eye for odd details and calm problem-solving fit cybersecurity work.",
      ms: "Ketelitian mengesan perkara luar biasa dan penyelesaian masalah yang tenang sesuai dengan keselamatan siber.",
    },
    unis: ["utem", "apu"],
    degree: {
      en: { name: "Bachelor's in Cybersecurity or Computer Science", duration: "3–4 years" },
      ms: { name: "Sarjana Muda Keselamatan Siber atau Sains Komputer", duration: "3–4 tahun" },
    },
  },
  "software-cloud-engineer": {
    keywords: [
      "software",
      "perisian",
      "programm(er|ing)",
      "cod(e|er|ing)\\b",
      "developer",
      "pengaturcara",
      "mengekod",
      "pengekodan",
      "cloud",
      "pengkomputeran awan",
      "web app",
      "devops",
    ],
    matchReason: {
      en: "Enjoying building things with code matches software and cloud work.",
      ms: "Keseronokan membina sesuatu dengan kod sepadan dengan kerja perisian dan awan.",
    },
    unis: ["um", "mmu", "uitm"],
    degree: {
      en: { name: "Bachelor's in Computer Science or Software Engineering", duration: "3–4 years" },
      ms: { name: "Sarjana Muda Sains Komputer atau Kejuruteraan Perisian", duration: "3–4 tahun" },
    },
  },
  "healthcare-nursing": {
    keywords: [
      "nurs",
      "jururawat",
      "kejururawatan",
      "healthcare",
      "hospital",
      "clinic",
      "klinik",
      "patient",
      "pesakit",
      "kesihatan",
    ],
    matchReason: {
      en: "Empathy, science interest, and staying calm under pressure suit nursing.",
      ms: "Empati, minat sains, dan ketenangan di bawah tekanan sesuai dengan kejururawatan.",
    },
    unis: ["um", "imu"],
    degree: {
      en: { name: "Bachelor of Nursing Science, then the LJM exam", duration: "4 years" },
      ms: {
        name: "Sarjana Muda Sains Kejururawatan, kemudian peperiksaan LJM",
        duration: "4 tahun",
      },
    },
  },
  "islamic-fintech-specialist": {
    keywords: [
      "fintech",
      "islamic financ",
      "islamic bank",
      "financial services",
      "financial technology",
      "teknologi kewangan",
      "kewangan islam",
      "perbankan",
      "finance\\b",
      "bank",
      "syariah",
      "shariah",
      "sukuk",
    ],
    matchReason: {
      en: "Interest in money, fairness, and technology fits Islamic finance and fintech.",
      ms: "Minat terhadap wang, keadilan, dan teknologi sesuai dengan kewangan Islam dan fintech.",
    },
    unis: ["uiam", "usim"],
    degree: {
      en: { name: "Bachelor's in Islamic Finance or Financial Technology", duration: "3–4 years" },
      ms: { name: "Sarjana Muda Kewangan Islam atau Teknologi Kewangan", duration: "3–4 tahun" },
    },
  },
  "green-energy-engineer": {
    keywords: [
      "green",
      "hijau",
      "solar",
      "renewable",
      "boleh baharu",
      "sustainab",
      "lestari",
      "esg\\b",
    ],
    matchReason: {
      en: "Caring about the environment while designing practical solutions suits green technology.",
      ms: "Prihatin terhadap alam sekitar sambil mereka penyelesaian praktikal sesuai dengan teknologi hijau.",
    },
    unis: ["utm", "uniten"],
    degree: {
      en: { name: "Bachelor's in Renewable Energy or Engineering", duration: "4 years" },
      ms: { name: "Sarjana Muda Tenaga Boleh Baharu atau Kejuruteraan", duration: "4 tahun" },
    },
  },
  "construction-project-manager": {
    keywords: [
      "construction",
      "pembinaan",
      "civil engineer",
      "jurutera awam",
      "kejuruteraan awam",
      "quantity survey",
      "ukur bahan",
      "bim\\b",
    ],
    matchReason: {
      en: "Liking to build, plan, and lead a team suits construction project management.",
      ms: "Kegemaran membina, merancang, dan memimpin pasukan sesuai dengan pengurusan projek pembinaan.",
    },
    unis: ["utm", "uitm"],
    degree: {
      en: {
        name: "Bachelor's in Civil Engineering or Construction Management",
        duration: "4 years",
      },
      ms: { name: "Sarjana Muda Kejuruteraan Awam atau Pengurusan Pembinaan", duration: "4 tahun" },
    },
  },
  "data-analytics-bi": {
    keywords: [
      "data analy",
      "penganalisis data",
      "analitik",
      "analytics",
      "business intelligence",
      "kepintaran perniagaan",
      "power bi",
    ],
    matchReason: {
      en: "Enjoying numbers and explaining what they mean fits data analytics.",
      ms: "Keseronokan meneliti angka dan menerangkan maksudnya sesuai dengan analitik data.",
    },
    unis: ["uum", "sunway"],
    degree: {
      en: { name: "Bachelor's in Business Analytics or Statistics", duration: "3–4 years" },
      ms: { name: "Sarjana Muda Analitik Perniagaan atau Statistik", duration: "3–4 tahun" },
    },
  },
  "supply-chain-logistics": {
    keywords: [
      "logistic",
      "logistik",
      "supply chain",
      "rantaian bekalan",
      "warehouse",
      "gudang",
      "procurement",
      "perolehan",
    ],
    matchReason: {
      en: "Organising people, stock, and timelines suits supply chain and logistics.",
      ms: "Kebolehan menyusun orang, stok, dan jadual sesuai dengan rantaian bekalan dan logistik.",
    },
    unis: ["uum", "uitm"],
    degree: {
      en: { name: "Bachelor's in Logistics or Supply Chain Management", duration: "3–4 years" },
      ms: { name: "Sarjana Muda Logistik atau Pengurusan Rantaian Bekalan", duration: "3–4 tahun" },
    },
  },
};

function buildRoute(
  uniKey: string,
  career: CareerContent,
  degree: CareerKnowledge["degree"]
): DreamyUniversityRoute {
  const { uniName, uniType } = UNIVERSITIES[uniKey];
  const isPublic = uniType === "public";
  return {
    uniKey,
    uniName,
    uniType,
    i18n: {
      en: {
        applicationNote: isPublic
          ? "Apply through UPUOnline after your SPM and Pre-U results. Check the latest entry requirements."
          : "Apply directly to the university. Check the latest entry requirements.",
        spmRequirements: [
          `Aim for good results in ${career.i18n.en.spmSubjects.join(", ")} (check the university's exact requirements)`,
          "A pass in Bahasa Melayu and History (Sejarah)",
        ],
        preU: {
          name: isPublic
            ? "Matrikulasi, STPM, or a university Asasi programme"
            : "University Foundation programme or A-Levels",
          duration: isPublic ? "1–1.5 years" : "1 year",
        },
        degree: degree.en,
      },
      ms: {
        applicationNote: isPublic
          ? "Mohon melalui UPUOnline selepas keputusan SPM dan Pra-U. Semak syarat kemasukan terkini."
          : "Mohon terus kepada universiti. Semak syarat kemasukan terkini.",
        spmRequirements: [
          `Sasarkan keputusan baik dalam ${career.i18n.ms.spmSubjects.join(", ")} (semak syarat tepat universiti)`,
          "Lulus Bahasa Melayu dan Sejarah",
        ],
        preU: {
          name: isPublic
            ? "Matrikulasi, STPM, atau program Asasi universiti"
            : "Program Asasi universiti atau A-Levels",
          duration: isPublic ? "1–1.5 tahun" : "1 tahun",
        },
        degree: degree.ms,
      },
    },
  };
}

function buildEntry(career: CareerContent): DreamyCareerEntry {
  const { keywords, matchReason, unis, degree } = KNOWLEDGE[career.id];
  const localized = (locale: Locale) => {
    const text = career.i18n[locale];
    return {
      title: text.title,
      subtitle: text.subtitle,
      summary: `${text.description} ${text.salaryRange}.`,
      matchReason: matchReason[locale],
      salarySource: text.salarySource,
    };
  };

  return {
    careerId: career.id,
    salaryRange: career.salaryRange,
    estimatedBadge: "Estimated (MY)",
    keywords,
    i18n: { en: localized("en"), ms: localized("ms") },
    routes: unis.map((uniKey) => buildRoute(uniKey, career, degree)),
  };
}

export const DREAMY_KB: Record<string, DreamyCareerEntry> = Object.fromEntries(
  CAREERS.map((career) => [career.id, buildEntry(career)])
);

export function getDreamyCareer(careerId: string): DreamyCareerEntry | undefined {
  return DREAMY_KB[careerId];
}
