/**
 * Accept → trusted contact (CRM) · ≠ Nostr relay auto-contact · Soft L3 invent false.
 * Covers pending leave Requests + land in Chats via merge + lane filter.
 */

import { describe, expect, it } from "vitest";
import { createLabTrustPorts } from "../trust/lab-trust-ports";
import { mergePrivateTrustHomeList } from "./merge-private-trust-home-list";
import {
  filterConversationsForChatsLane,
  partitionTrustSidebarEdges,
} from "./trust-sidebar-lanes";

const PEER_A = `90fd7df0${"a".repeat(52)}2745`.slice(0, 64);
const SELF = "11".repeat(32);

describe("Accept trust contact · CRM not relay", () => {
  it("Accept moves pending out of Requests into Chats as trusted contact", async () => {
    const trust = createLabTrustPorts({ selfPubkey: SELF });
    await trust.upsertPeer({ peerPubkey: PEER_A, state: "pending" });

    const before = await trust.listEdges();
    expect(partitionTrustSidebarEdges(before).requests).toHaveLength(1);
    expect(
      filterConversationsForChatsLane(
        mergePrivateTrustHomeList({ portRows: [], edges: before }),
        before,
      ),
    ).toHaveLength(0);

    const accepted = await trust.acceptTrustInvite(PEER_A);
    expect(accepted.edge.state).toBe("trusted");

    const after = await trust.listEdges();
    expect(partitionTrustSidebarEdges(after).requests).toHaveLength(0);
    const chats = filterConversationsForChatsLane(
      mergePrivateTrustHomeList({ portRows: [], edges: after }),
      after,
    );
    expect(chats).toHaveLength(1);
    expect(chats[0]?.id).toBe(PEER_A.toLowerCase());
  });

  it("pending invite never lands in Chats until Accept", async () => {
    const trust = createLabTrustPorts({ selfPubkey: SELF });
    await trust.upsertPeer({ peerPubkey: PEER_A, state: "pending" });
    const edges = await trust.listEdges();
    const merged = mergePrivateTrustHomeList({ portRows: [], edges });
    expect(merged).toHaveLength(1);
    expect(filterConversationsForChatsLane(merged, edges)).toHaveLength(0);
  });

  it("Leave removes peer from Chats when CRM membership is required", async () => {
    const trust = createLabTrustPorts({ selfPubkey: SELF });
    await trust.upsertPeer({ peerPubkey: PEER_A, state: "trusted" });
    await trust.leavePeer(PEER_A);
    const edges = await trust.listEdges();
    const orphanRows = [
      {
        id: PEER_A.toLowerCase(),
        peerLabel: "Ghost",
        preview: "test",
        updatedAtUnixMs: Date.now(),
      },
    ];
    expect(
      filterConversationsForChatsLane(orphanRows, edges, { requireCrmContact: true }),
    ).toHaveLength(0);
  });
});
