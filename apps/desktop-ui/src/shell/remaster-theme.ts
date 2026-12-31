/**
 * HFR10 / HFR21 — remaster theme preference → document `.dark` class.
 * Local residue only · ≠ theme sync Pass · ≠ legacy shell dump.
 */

import { LAB_AUTH_DOOR_DEFAULTS } from "../auth/lab-device-unlock-port";
import type { HumanFirstHfr10ThemePreference } from "../human-first-remaster-hfr10";
import {
  HUMAN_FIRST_HFR21_DARK_THEME_COLOR,
  HUMAN_FIRST_HFR21_LIGHT_THEME_COLOR,
} from "../human-first-remaster-hfr21";
import { HUMAN_FIRST_HFR24_STAMP } from "../human-first-remaster-hfr24";
import {
  readViteSettingsResidue,
  type ViteSettingsResidue,
} from "../settings/vite-settings-residue";

export type RemasterThemePreference = HumanFirstHfr10ThemePreference;
export type RemasterThemeMode = "light" | "dark";

export const REMASTER_THEME_CHANGED_EVENT = "obscur:remaster-theme-changed" as const;

export const isRemasterThemePreference = (
  value: unknown,
): value is RemasterThemePreference => (
  value === "light" || value === "dark" || value === "system"
);

export const readRemasterThemePreference = (
  residue: ViteSettingsResidue | null | undefined,
): RemasterThemePreference => {
  const raw = residue?.uiSettings.theme;
  return isRemasterThemePreference(raw) ? raw : "system";
};

export const resolveRemasterThemeMode = (
  preference: RemasterThemePreference,
  prefersDark?: boolean,
): RemasterThemeMode => {
  if (preference === "light") {
    return "light";
  }
  if (preference === "dark") {
    return "dark";
  }
  const dark = prefersDark ?? (
    typeof window !== "undefined"
    && typeof window.matchMedia === "function"
    && window.matchMedia("(prefers-color-scheme: dark)").matches
  );
  return dark ? "dark" : "light";
};

export const applyRemasterThemeMode = (mode: RemasterThemeMode): void => {
  if (typeof document === "undefined") {
    return;
  }
  const root = document.documentElement;
  root.classList.toggle("dark", mode === "dark");
  root.dataset.obscurTheme = mode;
  root.dataset.obscurVisual = HUMAN_FIRST_HFR24_STAMP;
  root.style.colorScheme = mode;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute(
      "content",
      mode === "dark"
        ? HUMAN_FIRST_HFR21_DARK_THEME_COLOR
        : HUMAN_FIRST_HFR21_LIGHT_THEME_COLOR,
    );
  }
};

export const applyRemasterThemeFromResidue = (
  residue: ViteSettingsResidue | null | undefined,
): RemasterThemeMode => {
  const preference = readRemasterThemePreference(residue);
  const mode = resolveRemasterThemeMode(preference);
  applyRemasterThemeMode(mode);
  if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
    window.dispatchEvent(new CustomEvent(REMASTER_THEME_CHANGED_EVENT, {
      detail: { preference, mode },
    }));
  }
  return mode;
};

/** Boot helper — profile residue or lab default. */
export const bootRemasterTheme = (profileId?: string): RemasterThemeMode => {
  const id = (profileId ?? LAB_AUTH_DOOR_DEFAULTS.profileId).trim() || "lab";
  return applyRemasterThemeFromResidue(readViteSettingsResidue(id));
};

/** Re-resolve when OS preference flips and residue theme is `system`. */
export const watchRemasterSystemTheme = (
  getPreference: () => RemasterThemePreference,
): (() => void) => {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => undefined;
  }
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = (): void => {
    if (getPreference() !== "system") {
      return;
    }
    applyRemasterThemeMode(resolveRemasterThemeMode("system", mq.matches));
  };
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }
  mq.addListener(onChange);
  return () => mq.removeListener(onChange);
};
