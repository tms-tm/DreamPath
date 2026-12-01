import React from "react";
import { cn } from "@/lib/utils";

/**
 * Dreamy's face, drawn to match the 3D mascot: pearl helmet, lavender ear caps and a dark visor
 * with glowing eyes. No background, so it sits on any surface in either theme.
 */
export function DreamyAvatar({ className, label }: { className?: string; label?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("shrink-0 drop-shadow-sm", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <radialGradient id="dreamy-helmet" cx="35%" cy="28%" r="80%">
          <stop offset="0%" stopColor="var(--color-dreamy-shine)" />
          <stop offset="100%" stopColor="var(--color-dreamy-pearl)" />
        </radialGradient>
      </defs>
      <circle cx="5" cy="21" r="3.4" fill="var(--color-dreamy-ear)" />
      <circle cx="35" cy="21" r="3.4" fill="var(--color-dreamy-ear)" />
      <circle cx="20" cy="21" r="15.5" fill="url(#dreamy-helmet)" />
      <rect x="8.5" y="13" width="23" height="15" rx="7.5" fill="var(--color-dreamy-visor)" />
      <ellipse cx="15" cy="19.5" rx="2.1" ry="2.9" fill="var(--color-dreamy-eye)" />
      <ellipse cx="25" cy="19.5" rx="2.1" ry="2.9" fill="var(--color-dreamy-eye)" />
      <path
        d="M16.5 23.6q3.5 2.6 7 0"
        fill="none"
        stroke="var(--color-dreamy-eye)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <ellipse cx="14" cy="11" rx="3.4" ry="1.6" fill="var(--color-dreamy-shine)" opacity="0.8" />
    </svg>
  );
}
