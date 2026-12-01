import { Suspense } from "react";
import { DashboardLoading, HomeView } from "@/features/careers/DashboardView";

export default function HomePage() {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <HomeView />
    </Suspense>
  );
}
