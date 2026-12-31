/**
 * R128 — human call duration display.
 * ≠ Soft L3 invent · ≠ conference invent.
 */

export const formatCallDurationMs = (
  durationMs: number | null | undefined,
): string => {
  if (typeof durationMs !== "number" || !Number.isFinite(durationMs) || durationMs < 0) {
    return "—";
  }
  if (durationMs < 1000) {
    return `${Math.floor(durationMs)}ms`;
  }
  const totalSeconds = Math.floor(durationMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const mm = minutes.toString().padStart(hours > 0 ? 2 : 1, "0");
  const ss = seconds.toString().padStart(2, "0");
  if (hours > 0) {
    return `${hours}:${mm.padStart(2, "0")}:${ss}`;
  }
  return `${minutes}:${ss}`;
};
