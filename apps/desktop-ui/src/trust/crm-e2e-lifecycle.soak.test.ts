import { describe, expect, it } from "vitest";
import { createLabTrustLifecycleBus } from "./lab-trust-lifecycle-bus";
import { createLabTrustPorts } from "./lab-trust-ports";
import {
  buildTrustLifecycleAdded,
  buildTrustLifecycleBlock,
  decodeTrustLifecycle,
  encodeTrustLifecycle,
} from "./trust-lifecycle-notify";

/**
 * CRM E2E lifecycle — block / add / leave confirmation (L1).
 * ≠ Soft L3 Fixed · ≠ Continuity Pass · ≠ invent contacts.
 */
describe("CRM E2E lifecycle soak", () => {
  it("OOB add notifies peer pending · block demotes · leave demotes", async () => {
    const pubkeyA = "aa".repeat(32);
    const pubkeyB = "bb".repeat(32);
    const bus = createLabTrustLifecycleBus();
    const profileA = createLabTrustPorts({ selfPubkey: pubkeyA, lifecycleBus: bus });
    const profileB = createLabTrustPorts({ selfPubkey: pubkeyB, lifecycleBus: bus });

    await profileA.upsertPeer({ peerPubkey: pubkeyB, state: "trusted" });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect((await profileA.listEdges()).find((row) => row.peerPubkey === pubkeyB)?.state)
      .toBe("trusted");
    expect((await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA)?.state)
      .toBe("pending");

    const accept = await profileB.acceptTrustInvite(pubkeyA);
    await profileA.ingestTrustInvitePlaintext?.(accept.plaintext!);
    expect((await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA)?.state)
      .toBe("trusted");

    await profileA.setBlocked(pubkeyB);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect((await profileA.listEdges()).find((row) => row.peerPubkey === pubkeyB)?.state)
      .toBe("blocked");
    expect((await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA))
      .toBeUndefined();
  });

  it("lifecycle kinds encode for block and added", () => {
    const block = encodeTrustLifecycle(buildTrustLifecycleBlock({
      fromPubkey: "11".repeat(32),
      toPubkey: "22".repeat(32),
    }));
    const added = encodeTrustLifecycle(buildTrustLifecycleAdded({
      fromPubkey: "11".repeat(32),
      toPubkey: "22".repeat(32),
    }));
    expect(decodeTrustLifecycle(block)?.kind).toBe("connection_block");
    expect(decodeTrustLifecycle(added)?.kind).toBe("connection_added");
  });

  it("mutual OOB trust then leave demotes peer", async () => {
    const pubkeyA = "cc".repeat(32);
    const pubkeyB = "dd".repeat(32);
    const bus = createLabTrustLifecycleBus();
    const profileA = createLabTrustPorts({ selfPubkey: pubkeyA, lifecycleBus: bus });
    const profileB = createLabTrustPorts({ selfPubkey: pubkeyB, lifecycleBus: bus });

    await profileA.upsertPeer({ peerPubkey: pubkeyB, state: "trusted" });
    await profileB.upsertPeer({ peerPubkey: pubkeyA, state: "trusted" });
    await new Promise((resolve) => setTimeout(resolve, 0));

    await profileA.leavePeer(pubkeyB);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect((await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA))
      .toBeUndefined();
  });
});
