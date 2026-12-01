-- Open DreamPath to all secondary school years.

ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_education_level_check;

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_education_level_check
  CHECK (education_level IN ('Form 1', 'Form 2', 'Form 3', 'Form 4', 'Form 5'));
