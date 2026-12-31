/**
 * U83 — presentational presence online cue label.
 * ≠ Soft L3 invent · ≠ presence sync Pass · ≠ Tor Verified.
 */

export const formatPresenceOnlineCueLabel = (
  active: boolean | null | undefined,
): string => {
  if (active !== true) {
    return "";
  }
  return "Online";
};
