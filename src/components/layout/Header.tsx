"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChevronDown, Volume2, VolumeX } from "lucide-react";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui";
import { CAREERS, getCareerById, resolveCareerId } from "@/content/careers";
import { copy as shellCopy } from "@/content/i18n/sections/shell";
import { useUnreadNotificationCount } from "@/features/notifications/useNotifications";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useProgressionStore } from "@/features/progression/useProgressionStore";
import { useSettingsStore } from "@/features/settings/useSettingsStore";
import { getDictionary } from "@/lib/i18n";
import { useHydrated } from "@/lib/useHydrated";
import { useLocale } from "@/lib/useLocale";
import { speakText, stopSpeaking } from "@/utils/sound";

export function Header() {
  const pathname = usePathname();
  const setProgressionCareer = useProgressionStore((state) => state.setActiveCareer);
  const hydrated = useHydrated();
  // Saved values exist only in the browser, so the first render uses the defaults, as the server did.
  const profileState = useProfileStore();
  const { nickname, avatarChar, activeCareerId } = hydrated
    ? profileState
    : useProfileStore.getInitialState();
  const { setActiveCareer } = profileState;
  const settingsState = useSettingsStore();
  const readAloudEnabled = hydrated
    ? settingsState.readAloudEnabled
    : useSettingsStore.getInitialState().readAloudEnabled;
  const { setSettings } = settingsState;
  const unreadCount = useUnreadNotificationCount();
  const locale = useLocale();
  const t = shellCopy[locale];
  const activeCareer = getCareerById(resolveCareerId(activeCareerId))!;

  const handleAudioToggle = () => {
    const nextVal = !readAloudEnabled;
    setSettings({ readAloudEnabled: nextVal });
    if (nextVal) {
      speakText(t.voiceEnabled(nickname), locale);
    } else {
      stopSpeaking();
    }
  };

  const handleCareerChange = (careerId: string) => {
    setActiveCareer(careerId);
    setProgressionCareer(careerId);
  };

  const isProfile = pathname === "/profile";

  return (
    <header className="h-16 px-3 sm:px-8 flex items-center justify-between gap-2 bg-surface/90 backdrop-blur-md sticky top-0 z-40 select-none border-b border-hairline/60">
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        {isProfile ? (
          <p className="text-xl font-bold tracking-tight text-on-surface truncate">
            {getDictionary(locale).nav.profile}
          </p>
        ) : (
          <>
            <p className="hidden lg:block text-lg font-bold tracking-tight text-on-surface truncate">
              {t.greeting(nickname)}
            </p>

            <div className="relative min-w-0 flex-1 max-w-64">
              <select
                value={activeCareer.id}
                onChange={(e) => handleCareerChange(e.target.value)}
                aria-label={t.activeCareer}
                className="appearance-none w-full truncate pl-3 pr-8 py-1.5 rounded-full border border-hairline bg-surface-container-lowest text-xs font-semibold text-on-surface hover:border-outline transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                {CAREERS.map((career) => (
                  <option key={career.id} value={career.id}>
                    {career.i18n[locale].title}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-on-surface-variant absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </>
        )}
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        <LanguageToggle />
        <ThemeToggle className="hidden sm:inline-flex" />

        <Button
          variant={readAloudEnabled ? "primary" : "secondary"}
          size="sm"
          onClick={handleAudioToggle}
          title={readAloudEnabled ? t.voiceOn : t.voiceOff}
          aria-label={readAloudEnabled ? t.disableVoice : t.enableVoice}
          className="hidden sm:inline-flex w-9 h-9 p-0 rounded-full"
        >
          {readAloudEnabled ? (
            <Volume2 className="w-4 h-4" aria-hidden="true" />
          ) : (
            <VolumeX className="w-4 h-4" aria-hidden="true" />
          )}
        </Button>

        <Link
          href="/notifications"
          aria-label={unreadCount > 0 ? t.unreadNotifications(unreadCount) : t.notifications}
          className="relative w-9 h-9 rounded-full border border-hairline bg-surface-container-lowest hover:bg-surface-container-low flex items-center justify-center text-on-surface-variant transition-colors"
        >
          <Bell className="w-4 h-4" aria-hidden="true" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error ring-2 ring-surface-container-lowest" />
          )}
        </Link>

        <Link
          href="/profile"
          aria-label={t.openProfile}
          className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 text-on-primary-fixed font-bold text-sm shadow-soft hover:opacity-90 transition-opacity"
        >
          {avatarChar || "D"}
        </Link>
      </div>
    </header>
  );
}
