/**
 * U78 — presentational composer busy cue label.
 * ≠ Soft L3 invent · ≠ delivered invent · ≠ Tor Verified.
 */

export const formatComposerBusyCueLabel = (
  busy: boolean | null | undefined,
): string => {
  if (busy !== true) {
    return "";
  }
  return "Sending…";
};
