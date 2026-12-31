/**
 * U17 / GA1d — presentational peer last-seen / presence label helper.
 * Donor thresholds from PWA presence-indicator · ≠ presence sync Pass.
 */

export type LastSeenTone = "online" | "recent" | "away" | "offline" | "unknown";

export type LastSeenKind =
  | "empty"
  | "just_now"
  | "online"
  | "seen_s"
  | "seen_m"
  | "seen_h"
  | "seen_d"
  | "offline";

export type LastSeenLabel = Readonly<{
  label: string;
  tone: LastSeenTone;
  kind: LastSeenKind;
  n?: number;
}>;

export const formatLastSeenLabel = (
  lastSeenAtMs: number | null | undefined,
  nowMs: number,
): LastSeenLabel => {
  if (
    typeof lastSeenAtMs !== "number"
    || !Number.isFinite(lastSeenAtMs)
    || lastSeenAtMs <= 0
    || !Number.isFinite(nowMs)
  ) {
    return { label: "", tone: "unknown", kind: "empty" };
  }

  const age = nowMs - lastSeenAtMs;
  if (age < 0) {
    return { label: "just now", tone: "online", kind: "just_now" };
  }
  if (age < 30_000) {
    return { label: "online", tone: "online", kind: "online" };
  }
  if (age < 60_000) {
    const n = Math.floor(age / 1000);
    return { label: `seen ${n}s ago`, tone: "recent", kind: "seen_s", n };
  }
  if (age < 300_000) {
    const n = Math.floor(age / 60_000);
    return { label: `seen ${n}m ago`, tone: "recent", kind: "seen_m", n };
  }
  if (age < 3_600_000) {
    const n = Math.floor(age / 60_000);
    return { label: `seen ${n}m ago`, tone: "away", kind: "seen_m", n };
  }
  if (age < 86_400_000) {
    const n = Math.floor(age / 3_600_000);
    return { label: `seen ${n}h ago`, tone: "away", kind: "seen_h", n };
  }
  if (age < 604_800_000) {
    const n = Math.floor(age / 86_400_000);
    return { label: `seen ${n}d ago`, tone: "offline", kind: "seen_d", n };
  }
  return { label: "offline", tone: "offline", kind: "offline" };
};
