import { describe, expect, it } from "vitest";
import { createLabProductSignalsPorts } from "./lab-product-signals-ports";

describe("lab ProductSignalsPorts", () => {
  it("typing · presence · push · delivered gate", async () => {
    const ports = createLabProductSignalsPorts();
    await ports.setTyping({ conversationId: "dm:a:b", isTyping: true });
    expect(await ports.getTyping("dm:a:b")).toBe(true);
    await ports.setPresence({ peerOrConversationId: "peer", lastSeenAtMs: 42 });
    expect(await ports.getPresence("peer")).toBe(42);
    await ports.registerPushToken("tok");
    expect(await ports.getPushToken()).toBe("tok");
    await expect(
      ports.markDeliveredWithPeerReceipt({
        messageEventId: "e1",
        peerReceiptEvidence: false,
      }),
    ).rejects.toThrow(/peerReceiptEvidence/);
    await ports.markDeliveredWithPeerReceipt({
      messageEventId: "e1",
      peerReceiptEvidence: true,
    });
    expect(await ports.wipePeerLocalThread("dm:a:b")).toBe(0);
  });

  it("F1c composer draft residue · ≠ draft sync Pass", async () => {
    const ports = createLabProductSignalsPorts();
    await ports.setComposerDraft!({ conversationId: "dm:a:b", body: "draft body" });
    expect(await ports.getComposerDraft!("dm:a:b")).toBe("draft body");
    expect(await ports.listComposerDraftIds!()).toEqual(["dm:a:b"]);
    await ports.clearComposerDraft!("dm:a:b");
    expect(await ports.getComposerDraft!("dm:a:b")).toBe("");
    await ports.setComposerDraft!({ conversationId: "dm:a:b", body: "again" });
    await ports.setComposerDraft!({ conversationId: "dm:c:d", body: "other" });
    await ports.clearAllComposerDrafts!();
    expect(await ports.listComposerDraftIds!()).toEqual([]);
  });
});
