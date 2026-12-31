/**
 * Remaster desktop window boot — secondary profile windows start hidden until reveal.
 * Mirrors PWA `window_reveal_current` contract · ≠ invent multi-profile Pass.
 */

import { isDesktopUiTauriShell, windowRevealCurrent } from "./window-tauri";

export type DesktopUiWindowBootPayload = Readonly<{
  windowLabel: string;
  profileId: string;
  launchMode?: "existing" | "new_window";
}>;

type WindowWithBoot = Window & {
  __OBSCUR_WINDOW_BOOT__?: Partial<DesktopUiWindowBootPayload>;
};

export const readDesktopUiWindowBootPayload = (): DesktopUiWindowBootPayload | null => {
  if (typeof window === "undefined") {
    return null;
  }
  const raw = (window as WindowWithBoot).__OBSCUR_WINDOW_BOOT__;
  const windowLabel = typeof raw?.windowLabel === "string" ? raw.windowLabel.trim() : "";
  const profileId = typeof raw?.profileId === "string" ? raw.profileId.trim() : "";
  const launchMode = raw?.launchMode === "new_window" || raw?.launchMode === "existing"
    ? raw.launchMode
    : undefined;
  if (!windowLabel || !profileId) {
    return null;
  }
  return { windowLabel, profileId, launchMode };
};

export const resolveDesktopUiBootProfileId = (fallback: string): string => {
  const fromBoot = readDesktopUiWindowBootPayload()?.profileId?.trim();
  return fromBoot && fromBoot.length > 0 ? fromBoot : fallback;
};

/** Secondary profile windows are created visible:false until frontend reveals. */
export const revealSecondaryDesktopUiWindowIfNeeded = (): void => {
  if (!isDesktopUiTauriShell()) {
    return;
  }
  const payload = readDesktopUiWindowBootPayload();
  const label = payload?.windowLabel?.trim() ?? "";
  if (!label || label === "main") {
    return;
  }
  void windowRevealCurrent();
};
