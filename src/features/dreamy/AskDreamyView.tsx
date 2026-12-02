"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import { ChatComposer } from "@/components/dreamy/ChatComposer";
import { ChatThread } from "@/components/dreamy/ChatThread";
import { DreamyAvatar } from "@/components/dreamy/DreamyAvatar";
import { DreamyBackdrop } from "@/components/dreamy/DreamyBackdrop";
import { DreamyMascot } from "@/components/dreamy/DreamyMascot";
import { copy as dreamyCopy } from "@/content/i18n/sections/dreamy";
import { copy as settingsCopy } from "@/content/i18n/sections/settings";
import { useDreamyChat } from "@/features/dreamy/useDreamyChat";
import { useSettingsStore } from "@/features/settings/useSettingsStore";
import { useHydrated } from "@/lib/useHydrated";
import { useLocale } from "@/lib/useLocale";

const ICON_BUTTON =
  "w-10 h-10 rounded-full bg-surface-container-lowest border border-hairline flex items-center justify-center text-on-surface hover:bg-surface-container transition shadow-soft cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none";

/** Closed while Dreamy is hidden in Settings. */
export function AskDreamyView() {
  const hydrated = useHydrated();
  const hidden = useSettingsStore((state) => state.hideDreamy);
  const locale = useLocale();
  if (!hydrated) return null;
  if (hidden) {
    const t = settingsCopy[locale];
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-3">
        <p className="text-base font-bold text-on-surface">{t.dreamyHiddenTitle}</p>
        <p className="text-sm text-on-surface-variant">{t.dreamyHiddenHint}</p>
        <Link
          href="/settings"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
        >
          {t.openSettings}
        </Link>
      </div>
    );
  }
  return <AskDreamyChat />;
}

function AskDreamyChat() {
  const t = dreamyCopy[useLocale()];
  const chat = useDreamyChat();

  return (
    <div className="relative min-h-[85vh] bg-surface overflow-x-clip flex flex-col justify-between rounded-3xl animate-fade-in border border-hairline">
      {/* Background artwork */}
      <DreamyBackdrop />

      {/* Left 3D Mascot Floating on large screens */}
      <div className="fixed left-[256px] bottom-28 z-20 hidden 2xl:flex flex-col items-center pointer-events-auto">
        <DreamyMascot mood={chat.mascotMood} onTap={() => chat.cheer(1800)} />
      </div>

      {/* Central Chat Column */}
      <div className="relative z-10 mx-auto w-full max-w-[800px] px-3 sm:px-4 pt-4 sm:pt-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Top Header Bar */}
          <header className="flex items-center justify-between gap-2 bg-surface-container-lowest/80 backdrop-blur-md border border-hairline px-4 py-3 rounded-2xl shadow-soft">
            <div className="flex items-center gap-3 min-w-0">
              <DreamyAvatar className="w-10 h-10" />
              <div className="min-w-0">
                <h1 className="text-base font-bold text-on-surface leading-tight">Dreamy</h1>
                <p className="text-xs text-on-surface-variant">{t.status}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={chat.reset}
                className={ICON_BUTTON}
                title={t.newChat}
                aria-label={t.newChat}
              >
                <Plus className="w-5 h-5" aria-hidden="true" />
              </button>
              <Link href="/" className={ICON_BUTTON} title={t.backHome} aria-label={t.backHome}>
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
          </header>

          {/* Message Thread */}
          <div className="mt-6 pb-8">
            <ChatThread chat={chat} />
          </div>
        </div>

        {/* Chips and input stay above the phone tab bar. */}
        <div className="sticky bottom-16 md:bottom-0 pt-3 pb-3 bg-surface/90 backdrop-blur-md border-t border-hairline">
          <ChatComposer chat={chat} />
        </div>
      </div>
    </div>
  );
}
