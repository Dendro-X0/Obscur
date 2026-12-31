/**
 * U6 / PHASE-UI-DONOR — bubble / typing / search-hits donor extract markers.
 * ≠ invent Tor Verified · ≠ Soft L3 invent · ≠ AV invent · ≠ MainShell dump.
 */

import { U5_NEXT_CUT_ID } from "./u5-ui-donor-row-header-section";

export const U6_UI_DONOR_BUBBLE_TYPING_SEARCH_TIP = true as const;

export const U6_MESSAGE_BUBBLE_SURFACE = true as const;
export const U6_TYPING_INDICATOR_SURFACE = true as const;
export const U6_MESSAGE_SEARCH_HITS_LIST = true as const;

export const U6_BUBBLE_PATH =
  "apps/desktop-ui/src/donor/MessageBubbleSurface.tsx" as const;
export const U6_TYPING_PATH =
  "apps/desktop-ui/src/donor/TypingIndicatorSurface.tsx" as const;
export const U6_SEARCH_HITS_PATH =
  "apps/desktop-ui/src/donor/MessageSearchHitsList.tsx" as const;

export const U6_FROM_U5_NEXT = U5_NEXT_CUT_ID;

/** Phase local inventory after U6 — NAMED-ASK or further named tip. */
export const U6_NEXT_CUT_ID = "NAMED-ASK" as const;
