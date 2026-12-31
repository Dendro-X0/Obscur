import { describe, expect, it } from "vitest";
import { isTrustHomeListState } from "./ports";
import { createLabTrustPorts } from "./lab-trust-ports";

/**
 * R4 — remaster Soft L3 CRM sticky matrix (lab dual-profile).
 * Claim: Remaster Soft L3 CRM sticky Pass (L1)
 * ≠ hung-dial Soft L3 Fixed · ≠ Continuity Pass · ≠ DM invent contacts
 */
describe("R4 Soft L3 CRM sticky soak", () => {
  it("invite → trusted → leave hides from home list → reconnect via invite", async () => {
    const pubkeyA = "a1".repeat(32);
    const pubkeyB = "b2".repeat(32);
    const profileA = createLabTrustPorts({ selfPubkey: pubkeyA });
    const profileB = createLabTrustPorts({ selfPubkey: pubkeyB });

    const request = await profileA.sendTrustRequest(pubkeyB);
    expect(request.edge.state).toBe("pending");
    await profileB.ingestTrustInvitePlaintext?.(request.plaintext!);
    const accept = await profileB.acceptTrustInvite(pubkeyA);
    expect(accept.edge.state).toBe("trusted");
    await profileA.ingestTrustInvitePlaintext?.(accept.plaintext!);

    expect((await profileA.listEdges()).every((row) => row.state === "trusted")).toBe(true);

    await profileA.leavePeer(pubkeyB);
    const afterLeave = await profileA.listEdges();
    expect(afterLeave.find((row) => row.peerPubkey === pubkeyB)).toBeUndefined();
    expect(afterLeave.every((row) => isTrustHomeListState(row.state))).toBe(true);

    const reconnect = await profileA.sendTrustRequest(pubkeyB);
    expect(reconnect.edge.state).toBe("pending");
    expect(isTrustHomeListState(reconnect.edge.state)).toBe(true);
  });

  it("block refuses invite · unblock does not resurrect trusted", async () => {
    const self = "c3".repeat(32);
    const peer = "d4".repeat(32);
    const ports = createLabTrustPorts({ selfPubkey: self });
    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    await ports.setBlocked(peer);
    expect((await ports.listEdges())[0]?.state).toBe("blocked");
    await expect(ports.sendTrustRequest(peer)).rejects.toThrow(/blocked/);
    await expect(ports.mutePeer(peer)).rejects.toThrow(/blocked/);

    const unblocked = await ports.unblockPeer(peer);
    expect(unblocked.state).toBe("none");
    expect((await ports.listEdges()).find((row) => row.peerPubkey === peer)).toBeUndefined();

    const invite = await ports.sendTrustRequest(peer);
    expect(invite.edge.state).toBe("pending");
    expect(invite.edge.state).not.toBe("trusted");
  });

  it("chat plaintext never invents contacts after leave", async () => {
    const self = "e5".repeat(32);
    const peer = "f6".repeat(32);
    const ports = createLabTrustPorts({ selfPubkey: self });
    await ports.upsertPeer({ peerPubkey: peer, state: "trusted" });
    await ports.leavePeer(peer);
    expect(await ports.ingestTrustInvitePlaintext?.("hey want to reconnect?")).toBeNull();
    expect(await ports.listEdges()).toEqual([]);
  });
});
