import { describe, expect, it } from "vitest";
import { createLabPrivateTrustHomePorts } from "./private-trust/lab-private-trust-ports";
import { createLabTrustPorts } from "./trust/lab-trust-ports";
import { isTrustHomeListState } from "./trust/ports";

/**
 * M2c L1 behavior — DM send does not invent CRM trusted edges.
 * Soft L3 Fixed not claimed.
 */
describe("M2c bridge-only behavior", () => {
  it("sendDm to a peer does not create a Trust edge", async () => {
    const peer = "cc".repeat(32);
    const trust = createLabTrustPorts({ selfPubkey: "dd".repeat(32) });
    const home = createLabPrivateTrustHomePorts({ preferPrivateDc: true });

    home.ensurePeerConversation?.(peer);
    const sent = await home.sendDm({
      conversationId: peer,
      body: "bridge-only ping",
      carrier: "private_dc",
    });
    expect(sent.ok).toBe(true);

    const edges = await trust.listEdges();
    expect(edges).toEqual([]);
  });

  it("trusted edge is required for home-list CRM semantics", async () => {
    const peer = "ee".repeat(32);
    const trust = createLabTrustPorts({ selfPubkey: "ff".repeat(32) });
    expect(isTrustHomeListState("trusted")).toBe(true);
    expect(isTrustHomeListState("pending")).toBe(true);
    expect(isTrustHomeListState("muted")).toBe(false);

    await trust.upsertPeer({ peerPubkey: peer, state: "trusted" });
    const edges = await trust.listEdges();
    expect(edges).toHaveLength(1);
    expect(edges[0]?.state).toBe("trusted");
  });
});
