/**
 * U61 — presentational message-edited cue label.
 * ≠ Soft L3 invent · ≠ edit sync Pass · ≠ Tor Verified.
 */

export const formatMessageEditedCueLabel = (
  editedAtUnixMs: number | null | undefined,
): string => {
  if (
    typeof editedAtUnixMs !== "number"
    || !Number.isFinite(editedAtUnixMs)
    || editedAtUnixMs <= 0
  ) {
    return "";
  }
  return "Edited";
};
