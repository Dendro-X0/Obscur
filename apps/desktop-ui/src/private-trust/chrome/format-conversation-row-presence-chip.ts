/**
 * U25 — presentational compact conversation-row presence chip label.
 * ≠ Soft L3 invent · ≠ presence sync Pass · ≠ Tor Verified.
 */

import type { LastSeenTone } from "./format-last-seen-label";

export const formatConversationRowPresenceChip = (
  tone: LastSeenTone | null | undefined,
): string => {
  if (tone === "offline") {
    return "Offline";
  }
  if (tone === "unknown") {
    return "";
  }
  return "";
};
