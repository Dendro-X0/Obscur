/**
 * U5 — presentational thread day label.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ server clock sync invent.
 */

const startOfLocalDayMs = (unixMs: number): number => {
  const d = new Date(unixMs);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export const formatThreadDayLabel = (
  sentAtUnixMs: number,
  nowUnixMs: number = Date.now(),
): string => {
  if (!Number.isFinite(sentAtUnixMs)) {
    return "";
  }
  const day = startOfLocalDayMs(sentAtUnixMs);
  const today = startOfLocalDayMs(nowUnixMs);
  const yesterday = today - 86_400_000;
  if (day === today) {
    return "Today";
  }
  if (day === yesterday) {
    return "Yesterday";
  }
  return new Date(sentAtUnixMs).toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: new Date(sentAtUnixMs).getFullYear() !== new Date(nowUnixMs).getFullYear()
      ? "numeric"
      : undefined,
  });
};

export const threadDayKey = (sentAtUnixMs: number): string => {
  if (!Number.isFinite(sentAtUnixMs)) {
    return "";
  }
  const d = new Date(sentAtUnixMs);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};
