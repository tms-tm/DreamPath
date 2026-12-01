/** Secondary school years DreamPath serves. The database check in supabase/migrations matches. */
export const FORM_LEVELS = ["Form 1", "Form 2", "Form 3", "Form 4", "Form 5"] as const;

export type FormLevel = (typeof FORM_LEVELS)[number];
