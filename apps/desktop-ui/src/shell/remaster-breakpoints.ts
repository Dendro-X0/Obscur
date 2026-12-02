/**
 * HFR4 — remaster product breakpoints (MASTER tokens).
 * Keep in sync with design-system/MASTER.md + styles.css --bp-* + narrow-messenger-pane.
 * ≠ invent responsive Pass from constants alone.
 */

import { NARROW_MESSENGER_MAX_WIDTH_PX } from "../private-trust/chrome/narrow-messenger-pane";

export const REMASTER_BP_NARROW_PX = 768 as const;
export const REMASTER_BP_TABLET_PX = 1024 as const;
export const REMASTER_BP_DESKTOP_PX = 1280 as const;
export const REMASTER_BP_WIDE_PX = 1536 as const;

/** Alias — messenger narrow pane uses the same MASTER narrow token. */
export const REMASTER_MESSENGER_NARROW_PX = NARROW_MESSENGER_MAX_WIDTH_PX;

export const REMASTER_BREAKPOINTS = Object.freeze({
  narrow: REMASTER_BP_NARROW_PX,
  tablet: REMASTER_BP_TABLET_PX,
  desktop: REMASTER_BP_DESKTOP_PX,
  wide: REMASTER_BP_WIDE_PX,
});

export type RemasterBreakpointId = keyof typeof REMASTER_BREAKPOINTS;
