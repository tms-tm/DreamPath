import { Suspense } from "react";
import { PracticeLoading } from "@/features/practice/PracticeLoading";
import { QuizPlayer } from "@/features/practice/QuizPlayer";

export default function QuizModePage() {
  return (
    <Suspense fallback={<PracticeLoading screen="quiz" />}>
      <QuizPlayer />
    </Suspense>
  );
}
