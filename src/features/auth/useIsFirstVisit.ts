import { useEffect, useState } from "react";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useHydrated } from "@/lib/useHydrated";

/**
 * True for someone who has not finished onboarding and was not signed in when the page loaded: the
 * home address shows them the landing page. Null while that is still unknown.
 *
 * The session is read once, so signing in from the landing page does not swap the screen away
 * before the student has moved on. This never loads account data.
 */
export function useIsFirstVisit(): boolean | null {
  const hydrated = useHydrated();
  const isOnboarded = useProfileStore((state) => state.isOnboarded);
  const [hadSession, setHadSession] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    const session = createSupabaseBrowserClient()?.auth.getSession();
    Promise.resolve(session)
      .then((result) => Boolean(result?.data.session))
      .catch(() => false)
      .then((found) => {
        if (active) setHadSession(found);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!hydrated) return null;
  if (isOnboarded) return false;
  return hadSession === null ? null : !hadSession;
}
