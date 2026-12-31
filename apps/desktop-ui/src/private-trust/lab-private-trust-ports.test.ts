import { describe, expect, it, vi } from "vitest";
import { PRIVATE_DC_SILENT_NOSTR_FALLBACK_REFUSED } from "@obscur/private-trust-engine";
import {
  getConversationUnreadStorageKey,
  isConversationUnread,
  setConversationUnread,
} from "./conversation-unread";
import { createLabPrivateTrustHomePorts } from "./lab-private-trust-ports";

const LAB_PEER = {
  id: "lab-peer-1",
  peerLabel: "Lab peer",
  preview: "seed",
  updatedAtUnixMs: 1,
};

describe("Cut 3.3 / PT2 lab private-trust ports", () => {
  it("defaults to private_dc when H-dc preference is on", () => {
    const ports = createLabPrivateTrustHomePorts({ preferPrivateDc: true, persistResidue: false });
    expect(ports.resolveProtocolId()).toBe("private_dc");
  });

  it("starts with empty conversation seed (PT2)", async () => {
    const ports = createLabPrivateTrustHomePorts({ preferPrivateDc: true, persistResidue: false });
    expect(await ports.listConversations()).toEqual([]);
  });

  it("lists conversations and accepts T3-face send without chat-state", async () => {
    const ports = createLabPrivateTrustHomePorts({
      preferPrivateDc: true,
      initialConversations: [LAB_PEER],
      persistResidue: false,
    });
    const conversations = await ports.listConversations();
    expect(conversations.length).toBeGreaterThan(0);
    const conversationId = conversations[0]!.id;

    const sent = await ports.sendDm({
      conversationId,
      body: "hello private-trust",
      carrier: "private_dc",
    });
    expect(sent.ok).toBe(true);
    expect(sent.deliveryStatus).toBe("accepted");

    const thread = await ports.listMessages(conversationId);
    expect(thread.some((row) => row.body === "hello private-trust")).toBe(true);
  });

  it("ensurePeerConversation seeds after Trust upsert without inventing from DMs", async () => {
    const ports = createLabPrivateTrustHomePorts({ preferPrivateDc: true, persistResidue: false });
    const peer = "aa".repeat(32);
    ports.ensurePeerConversation?.(peer);
    const rows = await ports.listConversations();
    expect(rows).toHaveLength(1);
    expect(rows[0]?.id).toBe(peer);
  });

  it("sendDm auto-seeds CRM-only peer (no Unknown conversation on residue boot)", async () => {
    const ports = createLabPrivateTrustHomePorts({ preferPrivateDc: true, persistResidue: false });
    const peer = "ab".repeat(32);
    // Merge can show this peer without ensurePeerConversation — send must still accept.
    const sent = await ports.sendDm({
      conversationId: peer,
      body: "after Accept",
      carrier: "private_dc",
    });
    expect(sent.ok).toBe(true);
    expect(sent.deliveryStatus).toBe("accepted");
    expect(sent.error).toBeUndefined();
    const thread = await ports.listMessages(peer);
    expect(thread.some((row) => row.body === "after Accept")).toBe(true);
  });

  it("K52 listUnreadConversationIds reads lab local residue", async () => {
    const profileId = "lab-k52";
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });
    const peer = "dd".repeat(32);
    setConversationUnread(profileId, peer, true);
    const ports = createLabPrivateTrustHomePorts({ preferPrivateDc: true, profileId, persistResidue: false });
    expect(await ports.listUnreadConversationIds?.()).toEqual([peer]);
  });

  it("K51 getConversation returns seeded lab row or null", async () => {
    const ports = createLabPrivateTrustHomePorts({
      preferPrivateDc: true,
      initialConversations: [LAB_PEER],
      persistResidue: false,
    });
    expect(await ports.getConversation?.(LAB_PEER.id)).toEqual(LAB_PEER);
    expect(await ports.getConversation?.("missing")).toBeNull();
  });

  it("K57 receiveInboundEnvelopes batches lab inbound rows", async () => {
    const ports = createLabPrivateTrustHomePorts({ profileId: "k57-lab", persistResidue: false });
    const out = await ports.receiveInboundEnvelopes?.({
      conversationId: "peer-k57",
      peerPubkey: "peer-k57",
      envelopes: [
        { envelope: "sealed-a", eventId: "e-a" },
        { envelope: "sealed-b" },
      ],
    });
    expect(out).toHaveLength(2);
    expect(out?.[0]?.eventId).toBe("e-a");
    const thread = await ports.listMessages("peer-k57");
    expect(thread.map((row) => row.body)).toEqual(["sealed-a", "sealed-b"]);
  });

  it("K49 persistT3Inbound inserts local inbound row", async () => {
    const ports = createLabPrivateTrustHomePorts({ preferPrivateDc: true, persistResidue: false });
    const peer = "cc".repeat(32);
    const persisted = await ports.persistT3Inbound?.({
      conversationId: peer,
      peerPubkey: peer,
      envelope: "lab-inbound-body",
      eventId: "lab-evt-1",
    });
    expect(persisted).toEqual({
      eventId: "lab-evt-1",
      conversationId: peer,
      plaintext: "lab-inbound-body",
    });
    const thread = await ports.listMessages(peer);
    expect(thread).toEqual([
      expect.objectContaining({
        id: "lab-evt-1",
        conversationId: peer,
        body: "lab-inbound-body",
        direction: "in",
        deliveryStatus: "accepted",
      }),
    ]);
  });

  it("MB1b persistT3Inbound ignores duplicate eventId (Nostr redelivery)", async () => {
    const ports = createLabPrivateTrustHomePorts({ preferPrivateDc: true, persistResidue: false });
    const peer = "dd".repeat(32);
    await ports.persistT3Inbound?.({
      conversationId: peer,
      peerPubkey: peer,
      envelope: "once",
      eventId: "same-evt",
    });
    await ports.persistT3Inbound?.({
      conversationId: peer,
      peerPubkey: peer,
      envelope: "once-again",
      eventId: "same-evt",
    });
    const thread = await ports.listMessages(peer);
    expect(thread).toHaveLength(1);
    expect(thread[0]?.id).toBe("same-evt");
    expect(thread[0]?.body).toBe("once");
  });

  it("K44 markConversationRead clears lab unread residue", async () => {
    const profileId = "lab-k44";
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });
    window.localStorage.removeItem(getConversationUnreadStorageKey(profileId));
    const peer = "bb".repeat(32);
    setConversationUnread(profileId, peer, true);
    expect(isConversationUnread(profileId, peer)).toBe(true);
    const ports = createLabPrivateTrustHomePorts({ preferPrivateDc: true, profileId, persistResidue: false });
    await ports.markConversationRead?.(peer);
    expect(isConversationUnread(profileId, peer)).toBe(false);
  });

  it("refuses silent Nostr fallback while private_dc is active", async () => {
    const ports = createLabPrivateTrustHomePorts({
      preferPrivateDc: true,
      initialConversations: [LAB_PEER],
      persistResidue: false,
    });
    const conversationId = (await ports.listConversations())[0]!.id;
    const refused = await ports.sendDm({
      conversationId,
      body: "should not fall back",
      carrier: "nostr",
    });
    expect(refused.ok).toBe(false);
    expect(refused.reasonCode).toBe(PRIVATE_DC_SILENT_NOSTR_FALLBACK_REFUSED);
  });

  it("removeLocalConversation drops orphan chat after Leave", async () => {
    const peer = "cc".repeat(32);
    const ports = createLabPrivateTrustHomePorts({ preferPrivateDc: true, persistResidue: false });
    ports.ensurePeerConversation?.(peer);
    expect(await ports.listConversations()).toHaveLength(1);
    await ports.removeLocalConversation?.(peer);
    expect(await ports.listConversations()).toHaveLength(0);
  });

  it("clearLocalHistory wipes thread messages on this device (R53)", async () => {
    const ports = createLabPrivateTrustHomePorts({
      preferPrivateDc: true,
      initialConversations: [LAB_PEER],
      persistResidue: false,
    });
    const conversationId = (await ports.listConversations())[0]!.id;
    await ports.sendDm({
      conversationId,
      body: "wipe me",
      carrier: "private_dc",
    });
    expect(await ports.listMessages(conversationId)).toHaveLength(1);
    await ports.clearLocalHistory?.(conversationId);
    expect(await ports.listMessages(conversationId)).toEqual([]);
    const rows = await ports.listConversations();
    expect(rows[0]?.preview).toBe("cleared locally");
    await expect(ports.clearLocalHistory?.("missing")).rejects.toThrow(/Conversation not found/);
  });

  it("deleteLocalMessage removes one row (R57)", async () => {
    const ports = createLabPrivateTrustHomePorts({
      preferPrivateDc: true,
      initialConversations: [LAB_PEER],
      persistResidue: false,
    });
    const conversationId = (await ports.listConversations())[0]!.id;
    await ports.sendDm({
      conversationId,
      body: "keep",
      carrier: "private_dc",
    });
    await ports.sendDm({
      conversationId,
      body: "drop",
      carrier: "private_dc",
    });
    const before = await ports.listMessages(conversationId);
    expect(before).toHaveLength(2);
    const drop = before.find((row) => row.body === "drop");
    expect(drop).toBeTruthy();
    await ports.deleteLocalMessage?.({
      conversationId,
      messageId: drop!.id,
    });
    const thread = await ports.listMessages(conversationId);
    expect(thread).toHaveLength(1);
    expect(thread[0]?.body).toBe("keep");
    await expect(
      ports.deleteLocalMessage?.({ conversationId, messageId: "missing" }),
    ).rejects.toThrow(/Message not found/);
  });
});
