// Safe Speech Synthesis with browser support check
export function speakText(text: string, locale: "en" | "ms" = "en") {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }
  try {
    window.speechSynthesis.cancel(); // Stop prior audio
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale === "ms" ? "ms-MY" : "en-MY";
    utterance.rate = 0.95; // Gentle pace for students
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore audio permission or browser restriction errors gracefully
  }
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

let audio: AudioContext | null = null;

/** One shared audio context; browsers allow only a few, and only after the page is used. */
function getAudio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  audio ??= new AudioCtx();
  if (audio.state === "suspended") void audio.resume().catch(() => undefined);
  return audio;
}

function tone(
  ctx: AudioContext,
  wave: OscillatorType,
  from: number,
  to: number,
  start: number,
  length: number,
  volume: number
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + length);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + length + 0.02);
}

export type SoundName = "success" | "click" | "star" | "levelUp" | "pop" | "appear";

// Play pleasant web audio sound effects for gamified rewards
export function playSound(type: SoundName) {
  try {
    const ctx = getAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === "pop") {
      // A bubble bursting: quick downward blip with a bright tick on top.
      tone(ctx, "sine", 880, 180, now, 0.14, 0.18);
      tone(ctx, "triangle", 2400, 1400, now, 0.05, 0.05);
      return;
    }
    if (type === "appear") {
      // A soft rising sparkle.
      [659.25, 880, 1318.5].forEach((freq, i) =>
        tone(ctx, "sine", freq * 0.98, freq, now + i * 0.07, 0.28, 0.08)
      );
      return;
    }
    if (type === "click") {
      tone(ctx, "sine", 440, 430, now, 0.08, 0.08);
    } else if (type === "success" || type === "star") {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) =>
        tone(ctx, "triangle", freq, freq, now + i * 0.08, 0.22, 0.12)
      );
    } else if (type === "levelUp") {
      [440, 554.37, 659.25, 880].forEach((freq, i) =>
        tone(ctx, "sine", freq, freq, now + i * 0.1, 0.35, 0.15)
      );
    }
  } catch {
    // Audio blocked or unsupported: stay silent.
  }
}
