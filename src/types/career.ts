export type TierId = "nebula";

export interface EducationTier {
  id: TierId;
  name: string;
  targetAge: string;
  gradeDesc: string;
  phase: string;
  description: string;
  quizQuestionsCount: number;
  xpPerQuiz: number;
  checkpointXp: number;
}

export const EDUCATION_TIERS: Record<TierId, EducationTier> = {
  nebula: {
    id: "nebula",
    name: "Nebula",
    targetAge: "Ages 13–15",
    gradeDesc: "Lower Secondary (Form 1–3)",
    phase: "Explore & Plan",
    description:
      "Goal-setting roadmaps, realistic case studies, and Malaysian SPM subject path mapping.",
    quizQuestionsCount: 5,
    xpPerQuiz: 40,
    checkpointXp: 80,
  },
};

export type SkillId =
  "html-css" | "javascript" | "problem-solving" | "communication" | "accessibility";
