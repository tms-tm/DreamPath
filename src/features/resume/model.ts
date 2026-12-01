import { PERSONA_EMAILS, type PersonaId, type ResumeFields } from "@/content/resume-personas";

export const EMPTY_RESUME: ResumeFields = {
  name: "",
  headline: "",
  school: "",
  email: "",
  phone: "",
  location: "",
  summary: "",
  education: "",
  gradYear: "",
  achievements: "",
  activities: "",
  languages: "",
};

export const DEMO_NICKNAME = "Demo Student";

export const SUMMARY_LIMIT = 300;

/**
 * Which made-up persona to prefill, if the student is on a dummy account. A signed-in account is
 * judged by its email only; without an account, only the Demo Student gets one.
 */
export function findPersona(input: {
  accountEmail: string | null;
  nickname: string;
}): PersonaId | null {
  if (input.accountEmail) {
    return PERSONA_EMAILS[input.accountEmail.toLowerCase()] ?? null;
  }
  return input.nickname === DEMO_NICKNAME ? "demo" : null;
}

/** One entry per non-empty line, as typed. */
export function toLines(text: string): string[] {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

/** A skill's 0–100 competency on the resume's five-step scale. */
export function toSkillLevel(competency: number): number {
  return Math.min(5, Math.max(1, Math.ceil(competency / 20)));
}
