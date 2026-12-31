/**
 * R87 — presentational message timestamp formatting.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ server clock sync invent.
 */

export type MessageTimestampMode = "clock" | "relative";

export const formatMessageTimestamp = (
  sentAtUnixMs: number,
  mode: MessageTimestampMode,
  nowUnixMs: number = Date.now(),
): string => {
  if (!Number.isFinite(sentAtUnixMs)) {
    return "";
  }
  if (mode === "clock") {
    return new Date(sentAtUnixMs).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  const deltaMs = Math.max(0, nowUnixMs - sentAtUnixMs);
  const seconds = Math.floor(deltaMs / 1000);
  if (seconds < 60) {
    return "just now";
  }
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) {
    return `${minutes}m ago`;
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 48) {
    return `${hours}h ago`;
  }
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};
