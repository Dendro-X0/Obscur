/**
 * U5 / PHASE-UI-DONOR — row / header / section donor extract markers.
 * ≠ invent Tor Verified · ≠ Soft L3 invent · ≠ AV invent · ≠ MainShell dump.
 */

import { U4_NEXT_CUT_ID } from "./u4-ui-donor-jump-separator-empty";

export const U5_UI_DONOR_ROW_HEADER_SECTION_TIP = true as const;

export const U5_CONVERSATION_ROW_SURFACE = true as const;
export const U5_THREAD_HEADER_BAR = true as const;
export const U5_CONVERSATION_LIST_SECTION_HEADER = true as const;

export const U5_ROW_SURFACE_PATH =
  "apps/desktop-ui/src/donor/ConversationRowSurface.tsx" as const;
export const U5_THREAD_HEADER_PATH =
  "apps/desktop-ui/src/donor/ThreadHeaderBar.tsx" as const;
export const U5_SECTION_HEADER_PATH =
  "apps/desktop-ui/src/donor/ConversationListSectionHeader.tsx" as const;

export const U5_FROM_U4_NEXT = U4_NEXT_CUT_ID;

/** Phase local inventory after U5 — NAMED-ASK or further named tip. */
export const U5_NEXT_CUT_ID = "NAMED-ASK" as const;
