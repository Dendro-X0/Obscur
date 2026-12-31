/**
 * U40 — presentational list-sort mode cue label.
 * ≠ Soft L3 invent · ≠ sort sync Pass · ≠ Tor Verified.
 */

import {
  conversationListSortLabel,
  type ConversationListSort,
} from "../conversation-list-sort";

export const formatListSortModeCueLabel = (
  mode: ConversationListSort | null | undefined,
): string => {
  if (!mode || mode === "newest") {
    return "";
  }
  return `Sort: ${conversationListSortLabel(mode)}`;
};
