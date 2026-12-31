import { describe, expect, it } from "vitest";
import { classifyAddPeerInput } from "./classify-add-peer-input";
import { createLabTrustPorts } from "./lab-trust-ports";
import { buildShareContactCard, encodeContactCard } from "./share-contact-wave-b";

/**
 * Connection Profile Add contact resolve path (L1).
 * Vanity alone never invents · Share Me → trusted CRM · Soft L3 invent false.
 */
describe("connection-profile-add-contact", () => {
  it("Share Me card paste classifies to hex with label · upsert trusts", async () => {
    const peer = "d1".repeat(32);
    const self = "e1".repeat(32);
    const card = encodeContactCard(buildShareContactCard({
      pubkey: peer,
      label: "ZB Buddy",
      avatarUrl: "https://example.com/zb.png",
    }));
    const classified = classifyAddPeerInput(card);
    expect(classified.kind).toBe("hex");
    expect(classified.peerPubkey).toBe(peer);
    expect(classified.peerLabel).toBe("ZB Buddy");

    const ports = createLabTrustPorts({ selfPubkey: self });
    await ports.upsertPeer({ peerPubkey: classified.peerPubkey!, state: "trusted" });
    await ports.setPeerLabel?.({
      peerPubkey: classified.peerPubkey!,
      label: classified.peerLabel ?? "OBSCUR-9BKUZB",
      avatarUrl: classified.peerAvatarUrl,
    });
    const edge = (await ports.listEdges())[0];
    expect(edge?.state).toBe("trusted");
    expect(edge?.displayLabel).toBe("ZB Buddy");
    expect(edge?.avatarUrl).toBe("https://example.com/zb.png");
  });

  it("friend-code paste alone stays deferred vanity · no invent", () => {
    const classified = classifyAddPeerInput("OBSCUR-9BKUZB");
    expect(classified.kind).toBe("deferred");
    expect(classified.deferredHint).toBe("vanity");
    expect(classified.peerPubkey).toBeUndefined();
  });
});
