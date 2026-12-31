/**
 * U16 — presentational typing-indicator label helper.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ typing sync Pass.
 */

export const formatTypingIndicatorLabel = (
  peerLabel: string | null | undefined,
): string => {
  const label = peerLabel?.trim() || "";
  if (!label) {
    return "";
  }
  return `${label} is typing…`;
};
