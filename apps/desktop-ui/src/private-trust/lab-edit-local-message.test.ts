import { describe, expect, it } from "vitest";
import { createLabPrivateTrustHomePorts } from "./lab-private-trust-ports";

describe("F1b lab editLocalMessage", () => {
  it("rewrites outgoing body and sets editedAtUnixMs", async () => {
    const ports = createLabPrivateTrustHomePorts({
      profileId: "f1b-lab",
      preferPrivateDc: true,
    });
    ports.ensurePeerConversation?.("peer-f1b");
    const conversations = await ports.listConversations();
    const conversationId = conversations[0]?.id;
    expect(conversationId).toBeTruthy();

    const sent = await ports.sendDm({
      conversationId: conversationId!,
      body: "original",
      carrier: "private_dc",
    });
    expect(sent.ok).toBe(true);
    expect(sent.messageId).toBeTruthy();

    const edited = await ports.editLocalMessage!({
      conversationId: conversationId!,
      messageId: sent.messageId!,
      body: "revised locally",
    });
    expect(edited.editedAtUnixMs).toBeGreaterThan(0);

    const thread = await ports.listMessages(conversationId!);
    const row = thread.find((item) => item.id === sent.messageId);
    expect(row?.body).toBe("revised locally");
    expect(row?.editedAtUnixMs).toBe(edited.editedAtUnixMs);
  });

  it("refuses inbound edit", async () => {
    const ports = createLabPrivateTrustHomePorts({
      profileId: "f1b-lab-in",
      preferPrivateDc: true,
      initialConversations: [{
        id: "peer-in",
        peerLabel: "peer-in",
        preview: "",
        updatedAtUnixMs: Date.now(),
      }],
    });
    await ports.persistT3Inbound!({
      conversationId: "peer-in",
      peerPubkey: "peer-in",
      envelope: "inbound-body",
      eventId: "in-1",
    });
    await expect(ports.editLocalMessage!({
      conversationId: "peer-in",
      messageId: "in-1",
      body: "nope",
    })).rejects.toThrow(/outgoing/i);
  });
});
