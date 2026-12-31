/**
 * U25 / donor densify — conversation-row activity crumb (Viewed / Active).
 * Local last-seen honesty · ≠ presence sync Pass · ≠ Soft L3 invent.
 */

import type { LastSeenLabel } from "../private-trust/chrome/format-last-seen-label";

export const formatConversationRowPresenceDetail = (
  row: LastSeenLabel | null | undefined,
): string => {
  if (!row) {
    return "";
  }
  switch (row.kind) {
    case "just_now":
      return "Viewed Just now";
    case "online":
      return "Active now";
    case "seen_s":
      return `Viewed ${row.n ?? 0}s ago`;
    case "seen_m":
      return `Viewed ${row.n ?? 0}m ago`;
    case "seen_h":
      return `Viewed ${row.n ?? 0}h ago`;
    case "seen_d":
      return `Viewed ${row.n ?? 0}d ago`;
    case "offline":
    case "empty":
    default:
      return "";
  }
};
