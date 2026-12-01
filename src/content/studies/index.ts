import type { StudyLessonContent } from "@/content/schemas";
import { AI_DATA_SCIENTIST_STUDIES } from "./ai-data-scientist";
import { CONSTRUCTION_PROJECT_MANAGER_STUDIES } from "./construction-project-manager";
import { CYBERSECURITY_ANALYST_STUDIES } from "./cybersecurity-analyst";
import { DATA_ANALYTICS_BI_STUDIES } from "./data-analytics-bi";
import { GREEN_ENERGY_ENGINEER_STUDIES } from "./green-energy-engineer";
import { HEALTHCARE_NURSING_STUDIES } from "./healthcare-nursing";
import { ISLAMIC_FINTECH_SPECIALIST_STUDIES } from "./islamic-fintech-specialist";
import { SEMICONDUCTOR_ENGINEER_STUDIES } from "./semiconductor-engineer";
import { SOFTWARE_CLOUD_ENGINEER_STUDIES } from "./software-cloud-engineer";
import { SUPPLY_CHAIN_LOGISTICS_STUDIES } from "./supply-chain-logistics";

export const STUDY_LESSONS: StudyLessonContent[] = [
  ...SEMICONDUCTOR_ENGINEER_STUDIES,
  ...AI_DATA_SCIENTIST_STUDIES,
  ...CYBERSECURITY_ANALYST_STUDIES,
  ...SOFTWARE_CLOUD_ENGINEER_STUDIES,
  ...HEALTHCARE_NURSING_STUDIES,
  ...ISLAMIC_FINTECH_SPECIALIST_STUDIES,
  ...GREEN_ENERGY_ENGINEER_STUDIES,
  ...CONSTRUCTION_PROJECT_MANAGER_STUDIES,
  ...DATA_ANALYTICS_BI_STUDIES,
  ...SUPPLY_CHAIN_LOGISTICS_STUDIES,
];

export function getStudiesByCareer(careerId: string): StudyLessonContent[] {
  return STUDY_LESSONS.filter((study) => study.careerId === careerId);
}

export function getStudyById(id: string): StudyLessonContent | undefined {
  return STUDY_LESSONS.find((study) => study.id === id);
}
