import { Suspense } from "react";
import { PracticeHubView } from "@/features/practice/PracticeHubView";
import { PracticeLoading } from "@/features/practice/PracticeLoading";

export default function PracticeModesPage() {
  return (
    <Suspense fallback={<PracticeLoading screen="hub" />}>
      <PracticeHubView />
    </Suspense>
  );
}
