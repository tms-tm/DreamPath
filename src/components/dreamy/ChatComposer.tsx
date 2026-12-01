"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { PromptChips } from "@/components/dreamy/PromptChips";
import { copy as dreamyCopy } from "@/content/i18n/sections/dreamy";
import type { DreamyChat } from "@/features/dreamy/useDreamyChat";
import { useLocale } from "@/lib/useLocale";

interface ChatComposerProps {
  chat: DreamyChat;
  inputRef?: React.Ref<HTMLInputElement>;
}

/** Suggestion chips, the question box and the reminder to double-check answers. */
export function ChatComposer({ chat, inputRef }: ChatComposerProps) {
  const locale = useLocale();
  const t = dreamyCopy[locale];

  return (
    <>
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        <PromptChips
          locale={locale}
          onSelect={chat.askAboutCurrent}
          chipClassName="px-3 min-h-[40px]"
        />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          chat.sendTyped();
        }}
        className="relative flex items-center bg-surface-container-lowest border border-hairline rounded-2xl p-1 shadow-soft focus-within:border-primary transition"
      >
        <input
          ref={inputRef}
          type="text"
          value={chat.inputText}
          onChange={(e) => chat.setInputText(e.target.value)}
          placeholder={t.placeholder}
          aria-label={t.inputLabel}
          // The box around this field shows focus, so the field draws no second outline.
          className="w-full min-w-0 px-3 py-2 text-sm text-on-surface placeholder:text-outline bg-transparent outline-none focus-visible:outline-none!"
        />
        <button
          type="submit"
          disabled={!chat.inputText.trim() || chat.isThinking}
          className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center hover:opacity-90 transition shrink-0 disabled:opacity-40 cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          title={t.send}
          aria-label={t.send}
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      </form>

      <p className="text-center text-[10px] text-on-surface-variant mt-1.5">{t.disclaimer}</p>
    </>
  );
}
