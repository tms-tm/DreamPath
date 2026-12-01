-- Move saved rows from the first five-career catalog to the 2026-2027 ten-career catalog.

ALTER TABLE public.profiles
  ALTER COLUMN active_career_id SET DEFAULT 'software-cloud-engineer';

-- Starting virtual salary for the default career: round(4200 * 0.30) = 1260.
ALTER TABLE public.user_progress
  ALTER COLUMN simulated_salary SET DEFAULT 1260;

UPDATE public.profiles
SET active_career_id = CASE active_career_id
  WHEN 'future-doctor' THEN 'healthcare-nursing'
  ELSE 'software-cloud-engineer'
END
WHERE active_career_id IN (
  'software-engineer', 'junior-lawyer', 'future-doctor', 'product-designer', 'master-chef'
);
