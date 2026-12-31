/**
 * U32 — presentational active conversation-list scope summary.
 * ≠ Soft L3 invent · ≠ mute sync Pass · ≠ Tor Verified · ≠ MainShell.
 */

import type { ConversationListScopeChip } from "./build-conversation-list-scope-chips";

export const formatConversationListActiveScopeSummary = (
  chips: ReadonlyArray<ConversationListScopeChip>,
): string => {
  const activeLabels = chips
    .filter((chip) => chip.active)
    .map((chip) => chip.label.trim())
    .filter((label) => label.length > 0);
  if (activeLabels.length === 0) {
    return "";
  }
  return `Filtering: ${activeLabels.join(" · ")}`;
};
