/**
 * C2 / PHASE-UI-DONOR-CLOSE — first-unread / divider / active-reply donor extract markers.
 * ≠ invent Tor Verified · ≠ Soft L3 invent · ≠ AV invent · ≠ MainShell dump.
 */

import { C1_NEXT_CUT_ID } from "./c1-ui-donor-close-presence-jump-composer";

export const C2_UI_DONOR_CLOSE_FIRST_UNREAD_DIVIDER_REPLY_TIP = true as const;

export const C2_JUMP_TO_FIRST_UNREAD_SURFACE = true as const;
export const C2_UNREAD_DIVIDER_SURFACE = true as const;
export const C2_ACTIVE_REPLY_SUMMARY_SURFACE = true as const;

export const C2_FIRST_UNREAD_PATH =
  "apps/desktop-ui/src/donor/JumpToFirstUnreadSurface.tsx" as const;
export const C2_UNREAD_DIVIDER_PATH =
  "apps/desktop-ui/src/donor/UnreadDividerSurface.tsx" as const;
export const C2_ACTIVE_REPLY_PATH =
  "apps/desktop-ui/src/donor/ActiveReplySummarySurface.tsx" as const;

export const C2_FROM_C1_NEXT = C1_NEXT_CUT_ID;

/** Phase local inventory after C2 — NAMED-ASK. */
export const C2_NEXT_CUT_ID = "NAMED-ASK" as const;
