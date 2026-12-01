import React from "react";

/**
 * The soft sky behind every app screen: slow aurora glows, a faint star field and a fine grain.
 * Built from theme tokens, so it turns from a pastel morning into a lavender night in dark mode.
 */
export function DreamSky() {
  return (
    <div
      className="dream-sky fixed inset-0 z-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div className="dream-aurora dream-aurora-a" />
      <div className="dream-aurora dream-aurora-b" />
      <div className="dream-aurora dream-aurora-c" />
      <div className="dream-stars" />
      <div className="dream-stars dream-stars-far" />
      <div className="dream-grain" />
    </div>
  );
}
