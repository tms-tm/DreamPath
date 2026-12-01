import { CAREERS, DEFAULT_CAREER_ID, getCareerById } from '@/content/careers';
import { DREAMY_KB } from '@/content/dreamy-kb';

export type DreamyIntentType =
  | 'greet'
  | 'salary'
  | 'route'
  | 'demand'
  | 'skills'
  | 'matches'
  | 'help';

export interface DetectedIntent {
  type: DreamyIntentType;
  careerId: string;
  uniKey?: string;
}

// Full titles count as keywords too, so a question that names a career always wins.
const CAREER_PATTERNS = CAREERS.map((career) => ({
  id: career.id,
  patterns: [
    ...DREAMY_KB[career.id].keywords,
    escapeRegex(career.i18n.en.title.toLowerCase()),
    escapeRegex(career.i18n.ms.title.toLowerCase()),
  ].map((source) => new RegExp(`(?<![a-z])(?:${source})`)),
}));

function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function findCareerInText(text: string): string | undefined {
  const t = text.toLowerCase();
  let best: { id: string; length: number } | undefined;

  for (const { id, patterns } of CAREER_PATTERNS) {
    for (const pattern of patterns) {
      const length = pattern.exec(t)?.[0].length ?? 0;
      if (length > (best?.length ?? 0)) best = { id, length };
    }
  }

  return best?.id;
}

/** Picks the career with the longest keyword match, otherwise the current career. */
export function detectCareerInText(text: string, fallbackCareerId = DEFAULT_CAREER_ID): string {
  const found = findCareerInText(text);
  if (found) return found;
  return getCareerById(fallbackCareerId) ? fallbackCareerId : DEFAULT_CAREER_ID;
}

const UNI_PATTERNS: Array<[string, RegExp]> = [
  ['uitm', /\buitm\b/],
  ['utem', /\butem\b/],
  ['utm', /\butm\b/],
  ['ukm', /\bukm\b/],
  ['uiam', /\b(uiam|iium)\b/],
  ['usim', /\busim\b/],
  ['uum', /\buum\b/],
  ['uniten', /\buniten\b/],
  ['sunway', /\bsunway\b/],
  ['mmu', /\bmmu\b|multimedia university/],
  ['apu', /\bapu\b/],
  ['imu', /\bimu\b/],
  ['um', /\bum\b|universiti malaya/],
];

export function detectUniInText(text: string): string | undefined {
  const t = text.toLowerCase();
  return UNI_PATTERNS.find(([, pattern]) => pattern.test(t))?.[0];
}

const GREETING =
  /^(hi+|hello+|hey+|hai|helo|hiya|yo|salam|assalamualaikum|selamat (pagi|petang|malam|sejahtera)|apa khabar)( dreamy| there)?[\s!.,?]*$/;

// Checked in order: the first pattern that matches decides the question type.
// Vague "future" wording comes last, so "SPM subjects for a future in nursing" stays a route.
const QUESTION_PATTERNS: Array<[DreamyIntentType, RegExp]> = [
  [
    'salary',
    /salary|salaries|\bpay\b|\bpaid\b|\bearn|\bwages?\b|gaji|pendapatan|elaun|\bbayaran|\brm\b|money|duit/,
  ],
  [
    'matches',
    /\bmatch|padanan|sepadan|cadangan|suggest|\b(suits?|fits?) (me|my)\b|top (3|three) (careers|match)|which careers? (should|suits?|fits?|is right|for me)|what careers? (should|can|suits?|fits?|is right|for me)|job for me|(kerja|kerjaya)( apa)?( yang)? sesuai|sesuai (kerja|kerjaya)|sesuai dengan saya|my skills|kemahiran saya|aptitude/,
  ],
  ['skills', /\bskills?\b|kemahiran/],
  [
    'demand',
    /demand|growth|\bgrowing\b|trend|outlook|shortage|hiring|vacanc|permintaan|pertumbuhan|prospek|kekurangan|peluang kerja/,
  ],
  [
    'route',
    /route|laluan|path|course|kursus|\bspm\b|matrikulasi|universit|study|belajar|degree|ijazah|asasi|stpm|diploma|foundation|syarat|kelayakan|requirement|become|get into|masuk|jadi/,
  ],
  ['demand', /future|masa depan/],
];

// Careers students may ask about that the catalog does not cover.
const UNLISTED_CAREER = /\b(doctor|lawyer|chef|doktor|peguam|cef)\b/;

export function detectIntent(text: string, currentCareerId = DEFAULT_CAREER_ID): DetectedIntent {
  const t = text.toLowerCase().trim();

  if (GREETING.test(t)) {
    return { type: 'greet', careerId: currentCareerId };
  }

  const careerId = detectCareerInText(t, currentCareerId);
  // Answering "how much does a doctor earn?" with another career's pay would mislead.
  if (UNLISTED_CAREER.test(t) && !findCareerInText(t)) {
    return { type: 'help', careerId };
  }
  const type = QUESTION_PATTERNS.find(([, pattern]) => pattern.test(t))?.[0] ?? 'help';

  return type === 'route' ? { type, careerId, uniKey: detectUniInText(t) } : { type, careerId };
}
