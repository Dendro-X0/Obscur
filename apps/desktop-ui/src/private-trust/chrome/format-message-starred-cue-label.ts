/**
 * U49 — presentational message-starred cue label.
 * ≠ Soft L3 invent · ≠ star sync Pass · ≠ Tor Verified.
 */

export const formatMessageStarredCueLabel = (
  starred: boolean | null | undefined,
): string => {
  if (starred !== true) {
    return "";
  }
  return "Starred";
};
