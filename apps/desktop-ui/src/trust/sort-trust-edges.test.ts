import { describe, expect, it } from "vitest";
import type { TrustEdgeRow } from "./ports";
import {
  nextTrustEdgesSort,
  sortTrustEdges,
} from "./sort-trust-edges";

const edge = (
  partial: Partial<TrustEdgeRow> & Pick<TrustEdgeRow, "peerPubkey">,
): TrustEdgeRow => ({
  state: "trusted",
  trustTier: null,
  updatedAtUnixMs: 0,
  ...partial,
});

describe("sort-trust-edges (R100)", () => {
  const rows = [
    edge({ peerPubkey: "aaa", displayLabel: "Zed", updatedAtUnixMs: 10 }),
    edge({ peerPubkey: "bbb", displayLabel: "Ann", updatedAtUnixMs: 30 }),
    edge({ peerPubkey: "ccc", displayLabel: "Mia", updatedAtUnixMs: 20 }),
  ];

  it("sorts name-asc by label", () => {
    expect(sortTrustEdges(rows, "name-asc").map((r) => r.displayLabel)).toEqual([
      "Ann",
      "Mia",
      "Zed",
    ]);
  });

  it("sorts newest", () => {
    expect(sortTrustEdges(rows, "newest").map((r) => r.updatedAtUnixMs)).toEqual([
      30, 20, 10,
    ]);
  });

  it("cycles sort modes", () => {
    expect(nextTrustEdgesSort("name-asc")).toBe("name-desc");
    expect(nextTrustEdgesSort("oldest")).toBe("name-asc");
  });
});
