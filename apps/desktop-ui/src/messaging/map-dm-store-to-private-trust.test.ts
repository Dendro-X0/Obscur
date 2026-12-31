import { describe, expect, it } from "vitest";
import {
  mapDmStoreConversationToPrivateTrustRow,
  mapDmStoreMessageToPrivateTrustRow,
} from "./map-dm-store-to-private-trust";

describe("mapDmStoreConversationToPrivateTrustRow (K51)", () => {
  it("maps store conversation including unreadCount", () => {
    const mapped = mapDmStoreConversationToPrivateTrustRow({
      id: "peer1",
      peerPubkey: "aabbccddeeff0011",
      lastEventId: "e1",
      lastMessageAt: 42,
      lastPlaintextPreview: "hello",
      unreadCount: 2,
    });
    expect(mapped).toEqual({
      id: "peer1",
      peerLabel: "aabbccdd…0011",
      preview: "hello",
      updatedAtUnixMs: 42,
      unreadCount: 2,
    });
  });

  it("hides Trust CRM invite/lifecycle previews from the chat list", () => {
    const mapped = mapDmStoreConversationToPrivateTrustRow({
      id: "peer1",
      peerPubkey: "aabbccddeeff0011",
      lastEventId: "e-crm",
      lastMessageAt: 99,
      lastPlaintextPreview: "obscur.trust.invite.v1:{\"v\":1}",
      unreadCount: 1,
    });
    expect(mapped.preview).toBe("conversation");
  });
});

describe("mapDmStoreMessageToPrivateTrustRow (K39)", () => {
  it("maps store row to remaster thread row", () => {
    const mapped = mapDmStoreMessageToPrivateTrustRow({
      eventId: "e1",
      conversationId: "peer1",
      senderPubkey: "aa".repeat(32),
      recipientPubkey: "bb".repeat(32),
      plaintext: "hi",
      kind: 1,
      createdAt: 1,
      receivedAt: 2,
      isOutgoing: true,
      replyToEventId: null,
      hasAttachment: false,
    });
    expect(mapped).toEqual({
      id: "e1",
      conversationId: "peer1",
      body: "hi",
      direction: "out",
      sentAtUnixMs: 2,
      deliveryStatus: "accepted",
    });
  });

  it("maps incoming direction from isOutgoing false", () => {
    const mapped = mapDmStoreMessageToPrivateTrustRow({
      eventId: "e2",
      conversationId: "peer1",
      senderPubkey: "bb".repeat(32),
      recipientPubkey: "aa".repeat(32),
      plaintext: "yo",
      kind: 1,
      createdAt: 5,
      receivedAt: 0,
      isOutgoing: false,
      replyToEventId: null,
      hasAttachment: false,
    });
    expect(mapped.direction).toBe("in");
    expect(mapped.sentAtUnixMs).toBe(5);
  });
});
