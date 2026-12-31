import { describe, expect, it } from "vitest";
import { createLabTrustLifecycleBus } from "./lab-trust-lifecycle-bus";
import { createLabTrustPorts } from "./lab-trust-ports";
import { isTrustHomeListState } from "./ports";

/**
 * R9a — remaster Soft L3 peer demote notify (lab dual-profile).
 * ≠ Soft L3 Fixed · ≠ Continuity Pass
 */
describe("R9a Soft L3 peer demote soak", () => {
  it("leave notifies peer demote · reconnect invite lands pending", async () => {
    const pubkeyA = "a9".repeat(32);
    const pubkeyB = "b9".repeat(32);
    const bus = createLabTrustLifecycleBus();
    const profileA = createLabTrustPorts({ selfPubkey: pubkeyA, lifecycleBus: bus });
    const profileB = createLabTrustPorts({ selfPubkey: pubkeyB, lifecycleBus: bus });

    const request = await profileA.sendTrustRequest(pubkeyB);
    await profileB.ingestTrustInvitePlaintext?.(request.plaintext!);
    const accept = await profileB.acceptTrustInvite(pubkeyA);
    await profileA.ingestTrustInvitePlaintext?.(accept.plaintext!);

    expect((await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA)?.state)
      .toBe("trusted");

    await profileA.leavePeer(pubkeyB);

    const peerAfterLeave = await profileB.listEdges();
    expect(peerAfterLeave.find((row) => row.peerPubkey === pubkeyA)).toBeUndefined();
    expect(peerAfterLeave.every((row) => isTrustHomeListState(row.state))).toBe(true);

    const reconnect = await profileA.sendTrustRequest(pubkeyB);
    await profileB.ingestTrustInvitePlaintext?.(reconnect.plaintext!);
    expect((await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA)?.state)
      .toBe("pending");
  });

  it("remove also demotes peer · chat body never invents edge", async () => {
    const pubkeyA = "c9".repeat(32);
    const pubkeyB = "d9".repeat(32);
    const bus = createLabTrustLifecycleBus();
    const profileA = createLabTrustPorts({ selfPubkey: pubkeyA, lifecycleBus: bus });
    const profileB = createLabTrustPorts({ selfPubkey: pubkeyB, lifecycleBus: bus });

    await profileA.upsertPeer({ peerPubkey: pubkeyB, state: "trusted" });
    await profileB.upsertPeer({ peerPubkey: pubkeyA, state: "trusted" });
    await profileA.removePeer(pubkeyB);
    expect((await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA)).toBeUndefined();
    expect(await profileB.ingestTrustInvitePlaintext?.("hey reconnect?")).toBeNull();
    expect(await profileB.listEdges()).toEqual([]);
  });
});
