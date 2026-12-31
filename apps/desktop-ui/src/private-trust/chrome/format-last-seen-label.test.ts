import { describe, expect, it } from "vitest";
import { formatLastSeenLabel } from "./format-last-seen-label";

describe("formatLastSeenLabel", () => {
  const now = 1_700_000_000_000;

  it("returns empty unknown when lastSeen missing", () => {
    expect(formatLastSeenLabel(null, now)).toEqual({
      label: "",
      tone: "unknown",
      kind: "empty",
    });
    expect(formatLastSeenLabel(undefined, now)).toEqual({
      label: "",
      tone: "unknown",
      kind: "empty",
    });
    expect(formatLastSeenLabel(0, now)).toEqual({
      label: "",
      tone: "unknown",
      kind: "empty",
    });
  });

  it("maps freshness thresholds", () => {
    expect(formatLastSeenLabel(now - 10_000, now)).toEqual({
      label: "online",
      tone: "online",
      kind: "online",
    });
    expect(formatLastSeenLabel(now - 45_000, now)).toEqual({
      label: "seen 45s ago",
      tone: "recent",
      kind: "seen_s",
      n: 45,
    });
    expect(formatLastSeenLabel(now - 120_000, now)).toEqual({
      label: "seen 2m ago",
      tone: "recent",
      kind: "seen_m",
      n: 2,
    });
    expect(formatLastSeenLabel(now - 600_000, now)).toEqual({
      label: "seen 10m ago",
      tone: "away",
      kind: "seen_m",
      n: 10,
    });
    expect(formatLastSeenLabel(now - 10_000_000, now)).toEqual({
      label: "seen 2h ago",
      tone: "away",
      kind: "seen_h",
      n: 2,
    });
    expect(formatLastSeenLabel(now - 200_000_000, now)).toEqual({
      label: "seen 2d ago",
      tone: "offline",
      kind: "seen_d",
      n: 2,
    });
    expect(formatLastSeenLabel(now - 700_000_000, now)).toEqual({
      label: "offline",
      tone: "offline",
      kind: "offline",
    });
  });
});
