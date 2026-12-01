"use client";

import { useRef, useState } from "react";
import { resolveCareerId } from "@/content/careers";
import type { DreamyMascotProps } from "@/components/dreamy/DreamyMascot";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useLocale } from "@/lib/useLocale";
import { detectIntent, type DetectedIntent } from "./intentMatcher";
import { buildDreamyPrompt, type DreamyPromptKind } from "./replies";

/**
 * Messages keep what was asked rather than the written sentence, so chips and answers are
 * rewritten when the student switches language. Typed questions stay exactly as typed.
 */
export type ChatMessage =
  | { id: string; sender: "user"; text: string }
  | { id: string; sender: "user"; prompt: { kind: DreamyPromptKind; careerId: string } }
  | { id: string; sender: "dreamy"; intent: DetectedIntent };

export type MascotMood = NonNullable<DreamyMascotProps["mood"]>;

const REPLY_DELAY_MS = 600;

/** The conversation shared by the floating chat box and the Ask Dreamy page. */
export function useDreamyChat() {
  const locale = useLocale();
  const activeCareerId = useProfileStore((state) => resolveCareerId(state.activeCareerId));

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [pendingIntent, setPendingIntent] = useState<DetectedIntent | null>(null);
  const [mascotMood, setMascotMood] = useState<MascotMood>("idle");
  // The career last talked about, until the student switches their active career.
  const [topic, setTopic] = useState<{ careerId: string; activeCareerId: string } | null>(null);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const messageCountRef = useRef(0);

  const currentCareer =
    topic && topic.activeCareerId === activeCareerId ? topic.careerId : activeCareerId;
  const isThinking = pendingIntent !== null;

  const nextId = () => `msg-${++messageCountRef.current}`;

  const cheer = (ms: number) => {
    setMascotMood("happy");
    setTimeout(() => setMascotMood("idle"), ms);
  };

  const answer = (question: ChatMessage, intent: DetectedIntent) => {
    setMessages((prev) => [...prev, question]);
    setTopic({ careerId: intent.careerId, activeCareerId });
    setPendingIntent(intent);
    setMascotMood("thinking");

    replyTimerRef.current = setTimeout(() => {
      setPendingIntent(null);
      cheer(2000);
      setMessages((prev) => [...prev, { id: nextId(), sender: "dreamy", intent }]);
    }, REPLY_DELAY_MS);
  };

  const sendTyped = () => {
    const text = inputText.trim();
    if (!text || isThinking) return;
    setInputText("");
    answer({ id: nextId(), sender: "user", text }, detectIntent(text, currentCareer));
  };

  const askAbout = (kind: DreamyPromptKind, careerId: string) => {
    if (isThinking) return;
    answer({ id: nextId(), sender: "user", prompt: { kind, careerId } }, { type: kind, careerId });
  };

  const reset = () => {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    setPendingIntent(null);
    setMessages([]);
    setTopic(null);
    cheer(1800);
  };

  return {
    messages,
    inputText,
    setInputText,
    pendingIntent,
    isThinking,
    mascotMood,
    setMascotMood,
    cheer,
    sendTyped,
    askAbout,
    askAboutCurrent: (kind: DreamyPromptKind) => askAbout(kind, currentCareer),
    reset,
    /** The text of a student's message in the current language. */
    questionText: (message: Extract<ChatMessage, { sender: "user" }>) =>
      "text" in message
        ? message.text
        : buildDreamyPrompt(message.prompt.kind, message.prompt.careerId, locale),
  };
}

export type DreamyChat = ReturnType<typeof useDreamyChat>;
