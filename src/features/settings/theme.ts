import { flushSync } from "react-dom";
import { useSettingsStore, type ThemeChoice } from "@/features/settings/useSettingsStore";

/** Whether a theme choice means dark right now on this device. */
export function isDark(choice: ThemeChoice): boolean {
  if (choice === "dark") return true;
  if (choice === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applyTheme(choice: ThemeChoice): void {
  document.documentElement.dataset.theme = isDark(choice) ? "dark" : "light";
}

/** Switches theme with a short crossfade, unless the student asked for less motion. */
export function chooseTheme(choice: ThemeChoice): void {
  const { reduceMotion, setSettings } = useSettingsStore.getState();
  const update = () => {
    flushSync(() => setSettings({ theme: choice }));
    applyTheme(choice);
  };
  const calm = reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !document.startViewTransition) update();
  else document.startViewTransition(update);
}
