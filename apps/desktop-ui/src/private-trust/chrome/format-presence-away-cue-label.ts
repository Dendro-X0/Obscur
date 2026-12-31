/**
 * U83 — presentational presence away cue label.
 * ≠ Soft L3 invent · ≠ presence sync Pass · ≠ Tor Verified.
 */

export const formatPresenceAwayCueLabel = (
  active: boolean | null | undefined,
): string => {
  if (active !== true) {
    return "";
  }
  return "Away";
};
