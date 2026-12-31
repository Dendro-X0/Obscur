import { describe, expect, it } from "vitest";
import { decodeTrustInvite, isTrustInvitePlaintext } from "@obscur/private-trust-engine";
import { createLabTrustPorts } from "./lab-trust-ports";

/**
 * PT3 lab dual-profile invite soak (headless).
 * ≠ Soft L3 Fixed · ≠ Soft L3 contact Pass · ≠ Continuity Pass.
 */
describe("PT3 lab dual-profile trust invite soak", () => {
  it("A requests → B pending → B accepts → both trusted; chat body never invents", async () => {
    const pubkeyA = "a1".repeat(32);
    const pubkeyB = "b2".repeat(32);
    const profileA = createLabTrustPorts({ selfPubkey: pubkeyA });
    const profileB = createLabTrustPorts({ selfPubkey: pubkeyB });

    const request = await profileA.sendTrustRequest(pubkeyB);
    expect(request.edge.state).toBe("pending");
    expect(isTrustInvitePlaintext(request.plaintext!)).toBe(true);
    expect(decodeTrustInvite(request.plaintext!)?.kind).toBe("trust_request");

    const ingested = await profileB.ingestTrustInvitePlaintext?.(request.plaintext!);
    expect(ingested?.edge.state).toBe("pending");
    expect(ingested?.edge.peerPubkey).toBe(pubkeyA);

    const accept = await profileB.acceptTrustInvite(pubkeyA);
    expect(accept.edge.state).toBe("trusted");
    expect(decodeTrustInvite(accept.plaintext!)?.kind).toBe("trust_accept");

    const aSeesAccept = await profileA.ingestTrustInvitePlaintext?.(accept.plaintext!);
    expect(aSeesAccept?.edge.state).toBe("trusted");
    expect(aSeesAccept?.edge.peerPubkey).toBe(pubkeyB);

    expect(await profileA.ingestTrustInvitePlaintext?.("hey want to connect?")).toBeNull();
    expect((await profileA.listEdges()).every((row) => row.state === "trusted")).toBe(true);
    expect((await profileB.listEdges()).every((row) => row.state === "trusted")).toBe(true);
  });

  it("refuses invite resurrect while blocked", async () => {
    const self = "c3".repeat(32);
    const peer = "d4".repeat(32);
    const ports = createLabTrustPorts({ selfPubkey: self });
    await ports.upsertPeer({ peerPubkey: peer, state: "blocked" });
    await expect(ports.sendTrustRequest(peer)).rejects.toThrow(/blocked/);
  });
});
