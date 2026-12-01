import type { QuizContent } from "@/content/schemas";
import { AI_DATA_SCIENTIST_QUIZZES } from "./ai-data-scientist";
import { CONSTRUCTION_PROJECT_MANAGER_QUIZZES } from "./construction-project-manager";
import { CYBERSECURITY_ANALYST_QUIZZES } from "./cybersecurity-analyst";
import { DATA_ANALYTICS_BI_QUIZZES } from "./data-analytics-bi";
import { GREEN_ENERGY_ENGINEER_QUIZZES } from "./green-energy-engineer";
import { HEALTHCARE_NURSING_QUIZZES } from "./healthcare-nursing";
import { ISLAMIC_FINTECH_SPECIALIST_QUIZZES } from "./islamic-fintech-specialist";
import { SEMICONDUCTOR_ENGINEER_QUIZZES } from "./semiconductor-engineer";
import { SOFTWARE_CLOUD_ENGINEER_QUIZZES } from "./software-cloud-engineer";
import { SUPPLY_CHAIN_LOGISTICS_QUIZZES } from "./supply-chain-logistics";

export const QUIZZES: QuizContent[] = [
  ...SEMICONDUCTOR_ENGINEER_QUIZZES,
  ...AI_DATA_SCIENTIST_QUIZZES,
  ...CYBERSECURITY_ANALYST_QUIZZES,
  ...SOFTWARE_CLOUD_ENGINEER_QUIZZES,
  ...HEALTHCARE_NURSING_QUIZZES,
  ...ISLAMIC_FINTECH_SPECIALIST_QUIZZES,
  ...GREEN_ENERGY_ENGINEER_QUIZZES,
  ...CONSTRUCTION_PROJECT_MANAGER_QUIZZES,
  ...DATA_ANALYTICS_BI_QUIZZES,
  ...SUPPLY_CHAIN_LOGISTICS_QUIZZES,
];

export function getQuizzesByCareer(careerId: string): QuizContent[] {
  return QUIZZES.filter((quiz) => quiz.careerId === careerId);
}

export function getQuizById(id: string): QuizContent | undefined {
  return QUIZZES.find((quiz) => quiz.id === id);
}
