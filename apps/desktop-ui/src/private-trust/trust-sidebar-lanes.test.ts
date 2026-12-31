import { describe, expect, it } from "vitest";
import type { TrustEdgeRow } from "../trust/ports";
import {
  filterConversationsForChatsLane,
  mapTrustEdgeToTriageRow,
  partitionTrustSidebarEdges,
  triagePreviewForTrustState,
} from "./trust-sidebar-lanes";

const edge = (
  peerPubkey: string,
  state: TrustEdgeRow["state"],
  updatedAtUnixMs = 1,
): TrustEdgeRow => ({
  peerPubkey,
  state,
  trustTier: null,
  updatedAtUnixMs,
});

describe("trust-sidebar-lanes · JIT1", () => {
  it("partitions pending → requests · blocked → junk", () => {
    const parts = partitionTrustSidebarEdges([
      edge("aa".repeat(32), "trusted"),
      edge("bb".repeat(32), "pending", 3),
      edge("cc".repeat(32), "blocked", 2),
      edge("dd".repeat(32), "muted"),
    ]);
    expect(parts.requests.map((row) => row.peerPubkey)).toEqual(["bb".repeat(32)]);
    expect(parts.junk.map((row) => row.peerPubkey)).toEqual(["cc".repeat(32)]);
  });

  it("filters chats lane away from requests and junk peers", () => {
    const peerA = "aa".repeat(32);
    const peerB = "bb".repeat(32);
    const peerC = "cc".repeat(32);
    const rows = [
      { id: peerA, peerLabel: "A", preview: "ok", updatedAtUnixMs: 1 },
      { id: peerB, peerLabel: "B", preview: "pending", updatedAtUnixMs: 2 },
      { id: peerC, peerLabel: "C", preview: "blocked", updatedAtUnixMs: 3 },
    ];
    const filtered = filterConversationsForChatsLane(rows, [
      edge(peerA, "trusted"),
      edge(peerB, "pending"),
      edge(peerC, "blocked"),
    ]);
    expect(filtered.map((row) => row.id)).toEqual([peerA]);
  });

  it("requireCrmContact drops orphan threads after Leave", () => {
    const peerA = "aa".repeat(32);
    const orphan = "ff".repeat(32);
    const rows = [
      { id: peerA, peerLabel: "A", preview: "ok", updatedAtUnixMs: 1 },
      { id: orphan, peerLabel: "Ghost", preview: "test", updatedAtUnixMs: 2 },
    ];
    const filtered = filterConversationsForChatsLane(
      rows,
      [edge(peerA, "trusted")],
      { requireCrmContact: true },
    );
    expect(filtered.map((row) => row.id)).toEqual([peerA]);
    expect(
      filterConversationsForChatsLane(rows, [], { requireCrmContact: true }),
    ).toEqual([]);
  });

  it("triage preview distinguishes connection request vs junk vs contact", () => {
    expect(triagePreviewForTrustState("pending")).toContain("Accept to message");
    expect(triagePreviewForTrustState("blocked")).toContain("Junk");
    expect(triagePreviewForTrustState("trusted")).toContain("Trusted contact");
    const row = mapTrustEdgeToTriageRow(edge("ee".repeat(32), "pending"));
    expect(row.preview).toBe("Wants to connect · Accept to message");
    expect(row.state).toBe("pending");
  });
});
