import { CAREERS, DEFAULT_CAREER_ID, getCareerById } from "@/content/careers";
import type { Locale } from "@/content/schemas";
import type { DetectedIntent, DreamyIntentType } from "./intentMatcher";

export type DreamyPromptKind = Extract<
  DreamyIntentType,
  "matches" | "route" | "salary" | "demand" | "skills"
>;

export interface DreamyReply {
  text: string;
  cardType?: "matches" | "route" | "salary";
  careerKey?: string;
  uniKey?: string;
}

const careerOrDefault = (careerId: string) =>
  getCareerById(careerId) ?? getCareerById(DEFAULT_CAREER_ID)!;

const COPY = {
  en: {
    prompt: {
      matches: () => "Which careers match my skills?",
      route: (title: string) => `What is the pathway into ${title} after SPM?`,
      salary: (title: string) => `What is the starting salary for ${title}?`,
      demand: (title: string) => `What is the job demand for ${title}?`,
      skills: (title: string) => `What are the top skills for ${title}?`,
    },
    matches:
      "Here are the top careers that best match the skills you demonstrated in Practice Modes!",
    salary: (title: string, range: string, source: string) =>
      `Estimated (MY) starting salary for ${title}: ${range}. Pay usually grows with experience.\nSource: ${source}`,
    demand: (title: string, demand: string, trend: string, source: string) =>
      `Job market for ${title}: ${demand}.\n${trend}\nSource: ${source}`,
    skills: (title: string) => `Top 3 skills for ${title}:`,
    route: (title: string, spm: string, preU: string, degree: string) =>
      `Pathway into ${title}:\n1. SPM subjects: ${spm}\n2. Pre-U: ${preU}\n3. Degree: ${degree}\nPick a university below to see its usual route.`,
    greet: (nickname: string) =>
      `Hello ${nickname}! What would you like to explore today? You can ask about career matches, courses after SPM, starting salaries, job demand, or top skills.`,
    help: (count: number, examples: string) =>
      `I can show pathways after SPM, starting salaries, job demand, and top skills for ${count} careers, or match careers to your skills. Try a suggestion below, or ask about ${examples}!`,
    or: "or",
  },
  ms: {
    prompt: {
      matches: () => "Kerjaya manakah yang sepadan dengan kemahiran saya?",
      route: (title: string) => `Bagaimanakah laluan ke bidang ${title} selepas SPM?`,
      salary: (title: string) => `Berapakah anggaran gaji permulaan bidang ${title}?`,
      demand: (title: string) => `Bagaimanakah permintaan pasaran bidang ${title}?`,
      skills: (title: string) => `Apakah kemahiran utama bidang ${title}?`,
    },
    matches:
      "Berikut ialah kerjaya terbaik yang sepadan dengan kemahiran yang anda tunjukkan dalam Mod Latihan!",
    salary: (title: string, range: string, source: string) =>
      `Gaji permulaan bagi ${title} [Estimated (MY)]: ${range}. Gaji biasanya meningkat dengan pengalaman.\nSumber: ${source}`,
    demand: (title: string, demand: string, trend: string, source: string) =>
      `Pasaran kerja bagi ${title}: ${demand}.\n${trend}\nSumber: ${source}`,
    skills: (title: string) => `3 kemahiran utama bagi ${title}:`,
    route: (title: string, spm: string, preU: string, degree: string) =>
      `Laluan ke bidang ${title}:\n1. Subjek SPM: ${spm}\n2. Pra-U: ${preU}\n3. Ijazah: ${degree}\nPilih universiti di bawah untuk melihat laluan lazimnya.`,
    greet: (nickname: string) =>
      `Hai ${nickname}! Apa yang anda ingin terokai hari ini? Anda boleh tanya tentang padanan kerjaya, kursus selepas SPM, gaji permulaan, permintaan kerja, atau kemahiran utama.`,
    help: (count: number, examples: string) =>
      `Saya boleh tunjukkan laluan selepas SPM, gaji permulaan, permintaan kerja, dan kemahiran utama bagi ${count} kerjaya, atau padankan kerjaya dengan kemahiran anda. Cuba cadangan di bawah, atau tanya tentang ${examples}!`,
    or: "atau",
  },
} as const;

const THINKING: Record<Locale, Record<DreamyIntentType, string>> = {
  en: {
    matches: "checking your Practice skills...",
    route: "looking up routes from SPM...",
    salary: "comparing pay in RM...",
    demand: "checking the job market...",
    skills: "listing the key skills...",
    greet: "saying hello...",
    help: "reading your question...",
  },
  ms: {
    matches: "menyemak kemahiran anda...",
    route: "mencari laluan dari SPM...",
    salary: "membandingkan gaji dalam RM...",
    demand: "menyemak pasaran kerja...",
    skills: "menyenaraikan kemahiran...",
    greet: "menyapa anda...",
    help: "membaca soalan anda...",
  },
};

/** What Dreamy says it is doing while the answer is on its way. */
export function dreamyThinkingLabel(type: DreamyIntentType, locale: Locale): string {
  return THINKING[locale][type];
}

/** The question text sent by the suggestion chips and card buttons. */
export function buildDreamyPrompt(
  kind: DreamyPromptKind,
  careerId: string,
  locale: Locale
): string {
  return COPY[locale].prompt[kind](careerOrDefault(careerId).i18n[locale].title);
}

/** Dreamy's pre-written answer, built only from the career catalog (no LLM). */
export function buildDreamyReply(
  intent: DetectedIntent,
  locale: Locale,
  nickname: string
): DreamyReply {
  const copy = COPY[locale];
  const career = careerOrDefault(intent.careerId);
  const info = career.i18n[locale];

  switch (intent.type) {
    case "matches":
      return { text: copy.matches, cardType: "matches" };
    case "salary":
      return {
        text: copy.salary(info.title, info.salaryRange, info.salarySource),
        cardType: "salary",
        careerKey: career.id,
      };
    case "route":
      return {
        text: copy.route(
          info.title,
          info.spmSubjects.join(", "),
          info.preUPaths.join(` ${copy.or} `),
          info.degreePathway
        ),
        cardType: "route",
        careerKey: career.id,
        uniKey: intent.uniKey,
      };
    case "demand":
      return {
        text: copy.demand(info.title, info.marketDemand, info.growthTrend, info.salarySource),
      };
    case "skills":
      return {
        text: [
          copy.skills(info.title),
          ...info.topSkills.map((skill, i) => `${i + 1}. ${skill}`),
        ].join("\n"),
      };
    case "greet":
      return { text: copy.greet(nickname) };
    case "help": {
      const examples = ["cybersecurity-analyst", "healthcare-nursing"]
        .map((id) => careerOrDefault(id).i18n[locale].title)
        .join(` ${copy.or} `);
      return { text: copy.help(CAREERS.length, examples) };
    }
  }
}
