import { describe, expect, it } from "vitest";
import {
  proveGroupsMultipartyPeerVisibility,
  runGroupsMultipartyPeerVisibilitySoak,
} from "./groups-multiparty-peer-visibility";
import { createRemasterMultipartyWire } from "./remaster-multiparty-wire";

describe("groups-multiparty-peer-visibility (R5p)", () => {
  it("refuses empty group id · claimable false", async () => {
    const wire = createRemasterMultipartyWire();
    const result = await proveGroupsMultipartyPeerVisibility({
      remasterPorts: wire.remasterPorts,
      peerPorts: wire.peerPorts,
      remasterPubkey: wire.remasterPubkey,
      peerPubkey: wire.peerPubkey,
      groupId: "",
    });
    expect(result.ok).toBe(false);
    expect(result.multipartySyncClaimable).toBe(false);
  });

  it("proves dual visibility on active room · Pass stays false", async () => {
    const wire = createRemasterMultipartyWire();
    const room = await wire.remasterPorts.createJoined({ name: "r5p-room" });
    const result = await proveGroupsMultipartyPeerVisibility({
      remasterPorts: wire.remasterPorts,
      peerPorts: wire.peerPorts,
      remasterPubkey: wire.remasterPubkey,
      peerPubkey: wire.peerPubkey,
      groupId: room.id,
    });
    expect(result.ok).toBe(true);
    expect(result.remasterSawPeer).toBe(true);
    expect(result.peerSawRemaster).toBe(true);
    expect(result.multipartySyncClaimable).toBe(false);
    expect(result.detail).toContain("Pass not claimed");
  });

  it("soak lands · claimable false", async () => {
    const result = await runGroupsMultipartyPeerVisibilitySoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.multipartySyncClaimable).toBe(false);
  });
});
