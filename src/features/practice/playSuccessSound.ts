import { useSettingsStore } from "@/features/settings/useSettingsStore";
import { playSound } from "@/utils/sound";

/** The reward sound for finishing an activity, if the student has sound effects on. */
export function playSuccessSound() {
  if (useSettingsStore.getState().soundEffectsEnabled) playSound("success");
}
