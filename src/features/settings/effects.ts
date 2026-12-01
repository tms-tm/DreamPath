import { useSettingsStore } from "@/features/settings/useSettingsStore";
import { playSound, type SoundName } from "@/utils/sound";

/** Plays a sound effect if the student has sound effects on. */
export function playEffect(name: SoundName): void {
  if (useSettingsStore.getState().soundEffectsEnabled) playSound(name);
}

/** True when the student or the device asks for less motion. */
export function prefersCalm(): boolean {
  if (typeof window === "undefined") return true;
  return (
    useSettingsStore.getState().reduceMotion ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
