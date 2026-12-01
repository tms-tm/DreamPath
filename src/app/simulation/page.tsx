import { Suspense } from "react";
import { PracticeLoading } from "@/features/practice/PracticeLoading";
import { ScenarioPlayer } from "@/features/practice/ScenarioPlayer";

export default function SimulationPage() {
  return (
    <Suspense fallback={<PracticeLoading screen="scenario" />}>
      <ScenarioPlayer />
    </Suspense>
  );
}
