"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";

const COUNT = 16;
const TONES = ["bg-primary", "bg-tertiary", "bg-secondary", "bg-on-sunshine-container"];

/** Fixed spread so every burst looks the same and needs no random numbers. */
const PARTICLES = Array.from({ length: COUNT }, (_, i) => {
  const angle = (i / COUNT) * Math.PI * 2 + (i % 2) * 0.2;
  const distance = 46 + ((i * 37) % 5) * 11;
  return {
    dx: Math.round(Math.cos(angle) * distance),
    dy: Math.round(Math.sin(angle) * distance),
    size: 4 + ((i * 7) % 4) * 1.5,
    star: i % 3 === 0,
    tone: TONES[i % TONES.length],
    delay: (i % 4) * 18,
  };
});

/** A one-off sparkle pop at a point on screen. Decoration only. */
export function PopBurst({ x, y, onDone }: { x: number; y: number; onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 800);
    return () => clearTimeout(timer);
  }, [onDone]);

  return createPortal(
    <div
      className="fixed z-[70] pointer-events-none"
      style={{ left: x, top: y }}
      aria-hidden="true"
    >
      <span className="pop-ring absolute -left-6 -top-6 w-12 h-12 rounded-full border-2 border-primary" />
      {PARTICLES.map((p, i) =>
        p.star ? (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className="pop-particle absolute text-tertiary"
            style={
              {
                width: p.size * 2,
                height: p.size * 2,
                left: -p.size,
                top: -p.size,
                "--dx": `${p.dx}px`,
                "--dy": `${p.dy}px`,
                animationDelay: `${p.delay}ms`,
              } as React.CSSProperties
            }
          >
            <path
              d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12C7 11 11 7 12 0Z"
              fill="currentColor"
            />
          </svg>
        ) : (
          <span
            key={i}
            className={`pop-particle absolute rounded-full ${p.tone}`}
            style={
              {
                width: p.size,
                height: p.size,
                left: -p.size / 2,
                top: -p.size / 2,
                "--dx": `${p.dx}px`,
                "--dy": `${p.dy}px`,
                animationDelay: `${p.delay}ms`,
              } as React.CSSProperties
            }
          />
        )
      )}
    </div>,
    document.body
  );
}
