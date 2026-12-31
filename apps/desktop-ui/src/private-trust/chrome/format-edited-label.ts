/**
 * U18 — presentational edited-message label helper.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ edit sync Pass · ≠ Tor Verified.
 */

export const formatEditedLabel = (
  editedAtUnixMs: number | null | undefined,
  nowMs: number = Date.now(),
): string => {
  if (
    typeof editedAtUnixMs !== "number"
    || !Number.isFinite(editedAtUnixMs)
    || editedAtUnixMs <= 0
    || !Number.isFinite(nowMs)
  ) {
    return "";
  }

  const age = nowMs - editedAtUnixMs;
  if (age < 60_000) {
    return "edited";
  }
  if (age < 3_600_000) {
    return `edited ${Math.max(1, Math.floor(age / 60_000))}m ago`;
  }
  if (age < 86_400_000) {
    return `edited ${Math.max(1, Math.floor(age / 3_600_000))}h ago`;
  }
  return "edited";
};
