import { Suspense } from "react";
import { EntryView } from "@/features/onboarding/EntryView";

export default function OnboardingEntryPage() {
  return (
    <Suspense>
      <EntryView />
    </Suspense>
  );
}
