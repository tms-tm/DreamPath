"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Plus, X } from "lucide-react";
import { ChatComposer } from "@/components/dreamy/ChatComposer";
import { ChatThread } from "@/components/dreamy/ChatThread";
import { DreamyAvatar } from "@/components/dreamy/DreamyAvatar";
import { DreamyMascot } from "@/components/dreamy/DreamyMascot";
import { PopBurst } from "@/components/dreamy/PopBurst";
import { playEffect, prefersCalm } from "@/features/settings/effects";
import { copy as dreamyCopy } from "@/content/i18n/sections/dreamy";
import { useDreamyChat } from "@/features/dreamy/useDreamyChat";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { useLocale } from "@/lib/useLocale";

const STORAGE_KEY = "dreampath_dreamy_pos";

const ICON_BUTTON =
  "w-10 h-10 rounded-full bg-surface-container-lowest border border-hairline flex items-center justify-center text-on-surface hover:bg-surface-container transition shadow-soft cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none";

export function AskDreamyOverlay() {
  const locale = useLocale();
  const t = dreamyCopy[locale];
  const nickname = useProfileStore((state) => state.nickname);
  const chat = useDreamyChat();
  const { mascotMood, setMascotMood } = chat;

  const [isOpen, setIsOpen] = useState(false);

  // Interactive Mascot State
  const [isReady, setIsReady] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isWaving, setIsWaving] = useState(false);
  const [isHopping, setIsHopping] = useState(false);
  const [tiltDeg, setTiltDeg] = useState(0);
  const [entranceCount, setEntranceCount] = useState(1);
  // The pop-out before the chat opens. The pop-in plays whenever the mascot mounts.
  const [isLeaving, setIsLeaving] = useState(false);
  const [burst, setBurst] = useState<{ id: number; x: number; y: number } | null>(null);
  const lastWaveRef = useRef(0);

  // Ambient speech bubble state
  const [bubbleText, setBubbleText] = useState("");
  const [showAmbientBubble, setShowAmbientBubble] = useState(false);
  const bubbleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const ambientIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const tipIndexRef = useRef(0);

  // Drag physics refs
  const wrapperRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const tiltRef = useRef(0);
  const tiltTargetRef = useRef(0);
  const dragRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    ox: number;
    oy: number;
    lastX: number;
    hasDragged: boolean;
  } | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  // Ambient speech bubble
  const say = useCallback(
    (text: string, ms = 3200) => {
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      setBubbleText(text);
      setShowAmbientBubble(true);
      setIsWaving(true);
      setMascotMood("happy");
      setTimeout(() => {
        setIsWaving(false);
        setMascotMood("idle");
      }, 1600);

      bubbleTimerRef.current = setTimeout(() => {
        setShowAmbientBubble(false);
      }, ms);
    },
    [setMascotMood]
  );

  const hush = useCallback(() => {
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    setShowAmbientBubble(false);
  }, []);

  // Periodic ambient teaser bubbles
  useEffect(() => {
    if (isOpen) {
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
      return;
    }

    const scheduleNextTeaser = (initial = false) => {
      const delay = initial ? 3000 : 12000 + Math.random() * 6000;
      ambientIntervalRef.current = setTimeout(() => {
        if (!isOpen && !dragRef.current?.hasDragged) {
          const tips = [t.introTip(nickname), ...t.tips];
          const nextTip = tips[tipIndexRef.current % tips.length];
          tipIndexRef.current += 1;
          say(nextTip);
        }
        scheduleNextTeaser(false);
      }, delay);
    };

    scheduleNextTeaser(true);

    return () => {
      if (ambientIntervalRef.current) clearTimeout(ambientIntervalRef.current);
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    };
  }, [isOpen, say, t, nickname]);

  const place = useCallback((x: number, y: number) => {
    if (typeof window === "undefined") return;
    const w = wrapperRef.current?.offsetWidth || 140;
    const h = wrapperRef.current?.offsetHeight || 180;
    const isPhone = window.innerWidth < 768;
    const m = isPhone ? { l: 12, r: 16, t: 48, b: 84 } : { l: 24, r: 36, t: 36, b: 24 };

    const clampedX = Math.max(m.l, Math.min(window.innerWidth - w - m.r, x));
    const clampedY = Math.max(m.t, Math.min(window.innerHeight - h - m.b, y));
    posRef.current = { x: clampedX, y: clampedY };

    if (wrapperRef.current) {
      wrapperRef.current.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
    }
  }, []);

  const savePosition = useCallback(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          rx: window.innerWidth - posRef.current.x,
          by: window.innerHeight - posRef.current.y,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const isPhone = window.innerWidth < 768;
    // Start in the bottom right corner; place() keeps it inside the margins, above the tab bar.
    let initialX = isPhone ? window.innerWidth : window.innerWidth - 160 - 32;
    let initialY = isPhone ? window.innerHeight : window.innerHeight - 200 - 28;

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "");
      if (saved && isFinite(saved.rx) && isFinite(saved.by)) {
        initialX = window.innerWidth - saved.rx;
        initialY = window.innerHeight - saved.by;
      }
    } catch {
      // fallback
    }

    place(initialX, initialY);
    const readyFrame = requestAnimationFrame(() => setIsReady(true));

    const handleResize = () => {
      place(posRef.current.x, posRef.current.y);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(readyFrame);
      window.removeEventListener("resize", handleResize);
    };
  }, [place]);

  useEffect(() => {
    let animId: number;
    const tick = () => {
      tiltRef.current += (tiltTargetRef.current - tiltRef.current) * 0.16;
      tiltTargetRef.current *= 0.86;
      setTiltDeg(tiltRef.current);
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // fallback
    }
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      ox: posRef.current.x,
      oy: posRef.current.y,
      lastX: e.clientX,
      hasDragged: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.hasDragged && Math.hypot(dx, dy) <= 6) return;

    if (!drag.hasDragged) {
      drag.hasDragged = true;
      setIsDragging(true);
      hush();
      setMascotMood("surprised");
    }

    tiltTargetRef.current = Math.max(-22, Math.min(22, (e.clientX - drag.lastX) * 1.6));
    drag.lastX = e.clientX;
    place(drag.ox + dx, drag.oy + dy);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || e.pointerId !== drag.id) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const hasDragged = drag.hasDragged;
    dragRef.current = null;
    tiltTargetRef.current = 0;
    setIsDragging(false);

    if (hasDragged) {
      savePosition();
      setIsHopping(true);
      setTimeout(() => setIsHopping(false), 520);
      setMascotMood("idle");
    } else {
      openChat();
    }
  };

  /** Sparkles burst from the middle of the mascot. */
  const sparkle = useCallback(() => {
    const box = wrapperRef.current?.getBoundingClientRect();
    if (!box || prefersCalm()) return;
    setBurst({ id: Date.now(), x: box.left + box.width / 2, y: box.bottom - box.height * 0.42 });
  }, []);
  const clearBurst = useCallback(() => setBurst(null), []);

  // Pops in with sparkles and a chime when it first appears and each time the chat closes.
  useEffect(() => {
    if (!isReady || isOpen) return;
    const frame = requestAnimationFrame(() => {
      sparkle();
      playEffect("appear");
    });
    return () => cancelAnimationFrame(frame);
  }, [isReady, isOpen, sparkle]);

  /** Dreamy pops like a bubble, then the chat grows from where it was. */
  const openChat = () => {
    hush();
    sparkle();
    playEffect("pop");
    if (prefersCalm()) {
      setIsOpen(true);
      chat.cheer(2000);
      return;
    }
    setIsLeaving(true);
    setTimeout(() => {
      setIsLeaving(false);
      setIsOpen(true);
      chat.cheer(2000);
    }, 200);
  };

  /** A hello wave when the pointer passes over, at most every few seconds. */
  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || dragRef.current) return;
    const now = Date.now();
    if (now - lastWaveRef.current < 4000) return;
    lastWaveRef.current = now;
    setIsWaving(true);
    chat.cheer(1400);
    setTimeout(() => setIsWaving(false), 1400);
  };

  const handleCloseChat = () => {
    setIsOpen(false);
    setEntranceCount((prev) => prev + 1);
  };

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 150);
    return () => clearTimeout(timer);
  }, [isOpen, chat.messages]);

  return (
    <>
      {burst && <PopBurst key={burst.id} x={burst.x} y={burst.y} onDone={clearBurst} />}
      {/* 1. FLOATING 3D DREAMY MASCOT */}
      {!isOpen && (
        <div
          ref={wrapperRef}
          onPointerDown={handlePointerDown}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="fixed top-0 left-0 z-50 pointer-events-auto cursor-grab active:cursor-grabbing select-none touch-none will-change-transform flex flex-col items-center"
          style={{
            visibility: isReady ? "visible" : "hidden",
          }}
          title={t.mascotHint}
          role="button"
          tabIndex={0}
          aria-label={t.askDreamy}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openChat();
            }
          }}
        >
          {showAmbientBubble && !isDragging && (
            <div className="absolute right-[85%] -top-3 max-w-[240px] bg-surface-container-lowest text-on-surface border border-hairline shadow-card rounded-2xl px-4 py-2 text-xs font-semibold select-none pointer-events-none animate-fade-in z-30 whitespace-nowrap hidden sm:flex items-center gap-1.5">
              <span>{bubbleText}</span>
              <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-surface-container-lowest border-t border-r border-hairline rotate-45" />
            </div>
          )}

          {!showAmbientBubble && !isDragging && (
            <div className="mb-1 px-3.5 py-1.5 bg-surface-container-lowest/95 text-on-surface text-xs font-bold rounded-full shadow-soft border border-hairline hidden sm:flex items-center gap-1.5 pointer-events-none">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span>{t.askDreamy}</span>
            </div>
          )}

          <div
            key={isReady ? "shown" : "waiting"}
            className={isLeaving ? "mascot-leave" : "mascot-enter"}
          >
            <div
              className={`transition-transform duration-75 ${
                isHopping ? "animate-dreamy-hop" : ""
              }`}
            >
              <DreamyMascot
                size="sm"
                mood={mascotMood}
                isDragging={isDragging}
                isWaving={isWaving}
                tiltDeg={tiltDeg}
                triggerEntrance={entranceCount}
                className="pointer-events-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. ASK DREAMY POP-UP CHATBOX */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={t.askDreamy}
          className="fixed bottom-20 md:bottom-6 right-3 sm:right-6 md:right-8 z-[55] w-[calc(100vw-1.5rem)] sm:w-[480px] md:w-[540px] h-[640px] max-h-[calc(100dvh-6rem)] bg-surface-container-low border border-hairline rounded-3xl shadow-float flex flex-col overflow-hidden chat-bloom"
        >
          {/* Header Bar */}
          <header className="flex items-center justify-between gap-2 px-4 py-3 bg-surface-container-lowest/90 backdrop-blur-md border-b border-hairline shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <DreamyAvatar className="w-9 h-9" />
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-on-surface leading-tight">Dreamy</h2>
                <p className="text-[11px] text-on-surface-variant">{t.status}</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {/* New Chat */}
              <button
                type="button"
                onClick={chat.reset}
                className={ICON_BUTTON}
                title={t.newChat}
                aria-label={t.newChat}
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Close Button */}
              <button
                type="button"
                onClick={handleCloseChat}
                className={ICON_BUTTON}
                title={t.close}
                aria-label={t.close}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Chat Messages Body */}
          <div className="flex-1 overflow-y-auto p-4">
            <ChatThread chat={chat} />
          </div>

          {/* Quick Chips & Input Footer */}
          <div className="p-3 bg-surface-container-lowest/80 backdrop-blur-md border-t border-hairline shrink-0">
            <ChatComposer chat={chat} inputRef={inputRef} />
          </div>
        </div>
      )}
    </>
  );
}
