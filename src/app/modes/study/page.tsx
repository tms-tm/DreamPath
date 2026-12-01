import { Suspense } from "react";
import { PracticeLoading } from "@/features/practice/PracticeLoading";
import { StudyReader } from "@/features/practice/StudyReader";

export default function StudyModePage() {
  return (
    <Suspense fallback={<PracticeLoading screen="study" />}>
      <StudyReader />
    </Suspense>
  );
}
