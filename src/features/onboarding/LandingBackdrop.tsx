import React from "react";

/** Fixed positions (percent of the hero), so the sky is the same on server and browser. */
const STARS = [
  { x: 6, y: 18, size: 14, delay: 0 },
  { x: 14, y: 52, size: 9, delay: 1.4 },
  { x: 21, y: 9, size: 8, delay: 2.6 },
  { x: 27, y: 74, size: 11, delay: 0.8 },
  { x: 73, y: 12, size: 10, delay: 1.9 },
  { x: 81, y: 66, size: 8, delay: 3.1 },
  { x: 88, y: 28, size: 15, delay: 0.4 },
  { x: 95, y: 56, size: 9, delay: 2.2 },
  { x: 43, y: 5, size: 7, delay: 3.5 },
  { x: 62, y: 80, size: 7, delay: 1.1 },
];

const DOTS = [
  [3, 36],
  [10, 70],
  [18, 30],
  [24, 46],
  [33, 14],
  [38, 84],
  [57, 8],
  [68, 24],
  [76, 46],
  [84, 10],
  [92, 76],
  [97, 20],
];

/** On phones the text fills the width, so sparkles stay above and below it. */
const clearOfText = (y: number) => (y > 10 && y < 70 ? "hidden sm:block" : "");

/** The soft dream sky behind the landing page headline. Decoration only. */
export function LandingBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Pastel sky and drifting glows */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-container/60 via-tertiary-container/30 to-surface" />
      <div className="absolute -top-24 -left-20 w-80 h-80 rounded-full bg-primary-container blur-3xl animate-drift" />
      <div className="absolute top-10 -right-24 w-96 h-96 rounded-full bg-tertiary-container blur-3xl animate-drift [animation-delay:-6s]" />
      <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-secondary-container/70 blur-3xl animate-drift [animation-delay:-11s]" />

      {/* Stars */}
      {STARS.map((star) => (
        <svg
          key={`${star.x}-${star.y}`}
          viewBox="0 0 24 24"
          className={`absolute text-primary/50 animate-twinkle ${clearOfText(star.y)}`}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
          }}
        >
          <path
            d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12C7 11 11 7 12 0Z"
            fill="currentColor"
          />
        </svg>
      ))}
      {DOTS.map(([x, y]) => (
        <span
          key={`${x}-${y}`}
          className={`absolute w-1 h-1 rounded-full bg-primary/30 ${clearOfText(y)}`}
          style={{ left: `${x}%`, top: `${y}%` }}
        />
      ))}

      {/* Shooting stars */}
      <span className="absolute left-[12%] top-[8%] h-0.5 w-20 rounded-full bg-gradient-to-r from-transparent to-primary/70 animate-shoot [animation-delay:1.5s]" />
      <span className="absolute left-[58%] top-[4%] h-0.5 w-14 rounded-full bg-gradient-to-r from-transparent to-tertiary/70 animate-shoot [animation-delay:6s]" />

      {/* Ringed planet and crescent moon, kept to the edges away from the text */}
      <div className="absolute hidden md:block left-[7%] top-[30%] animate-bob">
        <div className="relative w-24 h-24 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-tertiary-fixed-dim to-tertiary-container shadow-card" />
          <div className="absolute w-24 h-7 rounded-full border-2 border-tertiary/40 -rotate-12" />
        </div>
      </div>
      <svg
        viewBox="0 0 64 64"
        className="absolute hidden md:block right-[9%] top-[18%] w-16 h-16 text-primary-fixed-dim animate-bob [animation-delay:-3s]"
      >
        <path d="M44 6a28 28 0 1 0 14 40A24 24 0 0 1 44 6Z" fill="currentColor" />
      </svg>

      {/* Dream path winding over soft hills */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-28 sm:h-40"
      >
        <path
          d="M0 150C220 80 420 110 640 150s470 20 800-70v140H0Z"
          className="fill-primary-container/50 animate-sway"
        />
        <path
          d="M0 190c260-60 520-20 760 0s440-30 680-60v90H0Z"
          className="fill-secondary-container/60 animate-sway [animation-delay:-5s]"
        />
        <path d="M0 214c300-34 640-6 900-4s380-18 540-34v44H0Z" className="fill-surface" />
        <path
          d="M-20 205C260 170 420 215 700 180s420-90 760-80"
          fill="none"
          strokeWidth="2"
          strokeDasharray="2 10"
          strokeLinecap="round"
          className="stroke-primary/40 animate-path"
        />
      </svg>
    </div>
  );
}
