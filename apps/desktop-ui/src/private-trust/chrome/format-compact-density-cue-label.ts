/**
 * U38 — presentational compact-density cue label.
 * ≠ Soft L3 invent · ≠ settings sync Pass · ≠ Tor Verified.
 */

export const formatCompactDensityCueLabel = (
  compact: boolean | null | undefined,
): string => {
  if (compact !== true) {
    return "";
  }
  return "Compact density on";
};
