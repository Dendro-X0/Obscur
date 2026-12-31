/**
 * U12 / PHASE-UI-DONOR — archived / marked-unread / scope-summary donor extract markers.
 * ≠ invent Tor Verified · ≠ Soft L3 invent · ≠ AV invent · ≠ MainShell dump.
 */

import { U11_NEXT_CUT_ID } from "./u11-ui-donor-body-links-thread-banners";

export const U12_UI_DONOR_ARCHIVED_UNREAD_SCOPE_SUMMARY_TIP = true as const;

export const U12_THREAD_ARCHIVED_BANNER_SURFACE = true as const;
export const U12_THREAD_MARKED_UNREAD_BANNER_SURFACE = true as const;
export const U12_CONVERSATION_LIST_ACTIVE_SCOPE_SUMMARY_SURFACE = true as const;

export const U12_ARCHIVED_PATH =
  "apps/desktop-ui/src/donor/ThreadArchivedBannerSurface.tsx" as const;
export const U12_MARKED_UNREAD_PATH =
  "apps/desktop-ui/src/donor/ThreadMarkedUnreadBannerSurface.tsx" as const;
export const U12_SCOPE_SUMMARY_PATH =
  "apps/desktop-ui/src/donor/ConversationListActiveScopeSummarySurface.tsx" as const;

export const U12_FROM_U11_NEXT = U11_NEXT_CUT_ID;

/** Phase local inventory after U12 — NAMED-ASK or further named tip. */
export const U12_NEXT_CUT_ID = "NAMED-ASK" as const;
