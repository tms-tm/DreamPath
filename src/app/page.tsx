"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardView } from "@/features/careers/DashboardView";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useSession } from "@/features/auth/useSession";
import { useHydrated } from "@/lib/useHydrated";

export default function HomePage() {
  const router = useRouter();
  const { isOnboarded } = useProfileStore();
  const { isAuthenticated, isLoading } = useSession();
  const hydrated = useHydrated();

  useEffect(() => {
    if (!hydrated || isLoading) return;

    if (!isOnboarded && !isAuthenticated) {
      router.replace("/onboarding");
    }
  }, [hydrated, isLoading, isOnboarded, isAuthenticated, router]);

  if (!hydrated || isLoading || (!isOnboarded && !isAuthenticated)) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  return <DashboardView />;
}
