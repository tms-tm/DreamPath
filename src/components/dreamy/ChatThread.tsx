"use client";

import React, { useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";
import { DreamyAvatar } from "@/components/dreamy/DreamyAvatar";
import { CareerMatchesCard } from "@/components/dreamy/cards/CareerMatchesCard";
import { CourseRouteCard } from "@/components/dreamy/cards/CourseRouteCard";
import { SalaryCard } from "@/components/dreamy/cards/SalaryCard";
import { copy as dreamyCopy } from "@/content/i18n/sections/dreamy";
import { buildDreamyReply, dreamyThinkingLabel } from "@/features/dreamy/replies";
import type { DreamyChat } from "@/features/dreamy/useDreamyChat";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useLocale } from "@/lib/useLocale";

function DreamyBubble({ text, children }: { text: string; children?: React.ReactNode }) {
  return (
    <div className="space-y-2 animate-fade-in">
      <div className="flex items-center gap-2">
        <DreamyAvatar className="w-6 h-6" />
        <span className="text-sm font-bold text-on-surface">Dreamy</span>
      </div>
      <div className="text-on-surface text-sm leading-relaxed sm:pl-8 whitespace-pre-line">
        {text}
      </div>
      {children && <div className="sm:pl-8 pt-1">{children}</div>}
    </div>
  );
}

/** The greeting, every question and answer, and the "thinking" line. */
export function ChatThread({ chat }: { chat: DreamyChat }) {
  const locale = useLocale();
  const t = dreamyCopy[locale];
  const nickname = useProfileStore((state) => state.nickname);
  const bottomRef = useRef<HTMLDivElement>(null);
  const { messages, pendingIntent } = chat;

  useEffect(() => {
    if (messages.length === 0) return;
    const timer = setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 80);
    return () => clearTimeout(timer);
  }, [messages, pendingIntent]);

  const showRoute = (careerId: string) => chat.askAbout("route", careerId);
  const compareSalary = (careerId: string) => chat.askAbout("salary", careerId);

  return (
    <div className="space-y-5" aria-live="polite">
      <DreamyBubble text={t.greeting(nickname)} />

      {messages.map((message) => {
        if (message.sender === "user") {
          return (
            <div key={message.id} className="flex justify-end animate-fade-in">
              <div className="max-w-[85%] bg-primary-container text-on-primary-fixed font-medium px-4 py-2.5 rounded-2xl rounded-tr-xs text-sm shadow-soft wrap-anywhere">
                {chat.questionText(message)}
              </div>
            </div>
          );
        }

        const reply = buildDreamyReply(message.intent, locale, nickname);
        return (
          <DreamyBubble key={message.id} text={reply.text}>
            {reply.cardType === "matches" ? (
              <CareerMatchesCard onSelectRoute={showRoute} />
            ) : reply.cardType === "route" ? (
              <CourseRouteCard careerKey={reply.careerKey} initialUni={reply.uniKey} />
            ) : reply.cardType === "salary" ? (
              <SalaryCard careerKey={reply.careerKey} onCompareCareer={compareSalary} />
            ) : null}
          </DreamyBubble>
        );
      })}

      {pendingIntent && (
        <div className="animate-pulse sm:pl-8 flex items-center gap-2 text-xs sm:text-sm text-primary font-semibold">
          <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
          <span>{t.thinking(dreamyThinkingLabel(pendingIntent.type, locale))}</span>
        </div>
      )}

      {/* The margin keeps the newest message clear of the input on the Ask Dreamy page. */}
      <div ref={bottomRef} className="scroll-mb-56" />
    </div>
  );
}
