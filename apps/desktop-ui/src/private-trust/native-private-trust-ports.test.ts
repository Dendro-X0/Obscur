import { describe, expect, it, vi } from "vitest";
import type { EngineInvokeRequest, HostEnginePort } from "@obscur/engine-contracts";
import { PRIVATE_DC_SILENT_NOSTR_FALLBACK_REFUSED } from "@obscur/private-trust-engine";
import { createNativePrivateTrustHomePorts } from "./native-private-trust-ports";

const createHost = (
  invoke: (request: EngineInvokeRequest) => Promise<{ ok: boolean; data?: unknown; errorMessage?: string }>,
): HostEnginePort => ({
  invoke: async (request) => invoke(request),
  getSnapshot: async (engine, scope) => ({
    engine,
    scope,
    phase: "ready",
    revision: 1,
  }),
  subscribe: () => () => undefined,
});

describe("Cut 4.2 native PrivateTrustHomePorts", () => {
  it("lists via HostEnginePort and refuses silent Nostr", async () => {
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      if (request.method === "listRelationshipEdges") {
        return {
          ok: true,
          data: [
            {
              profile_id: "lab",
              peer_pubkey: "e".repeat(64),
              state: "trusted",
              trust_tier: null,
              updated_at: 10,
            },
          ],
        };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const ports = createNativePrivateTrustHomePorts({
      host: createHost(invoke),
      profileId: "lab",
      preferPrivateDc: true,
      deliverHomeEnvelope: async () => ({ id: "unused" }),
    });

    expect(ports.resolveProtocolId()).toBe("private_dc");
    const conversations = await ports.listConversations();
    expect(conversations).toHaveLength(1);

    const refused = await ports.sendDm({
      conversationId: conversations[0]!.id,
      body: "no silent fallback",
      carrier: "nostr",
    });
    expect(refused.ok).toBe(false);
    expect(refused.reasonCode).toBe(PRIVATE_DC_SILENT_NOSTR_FALLBACK_REFUSED);
  });

  it("sends nostr via DmStore when shell lease present · Matrix remains separate", async () => {
    const sender = "aa".repeat(32);
    const peer = "bb".repeat(32);
    const sk = "cc".repeat(32);
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      if (request.method === "insertMessage" || request.method === "upsertConversation") {
        return { ok: true };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const ports = createNativePrivateTrustHomePorts({
      host: createHost(invoke),
      profileId: "lab",
      preferPrivateDc: false,
      initialProtocolId: "nostr",
      resolveNostrSenderPubkey: () => sender,
      deliverHomeEnvelope: async () => ({ id: "unused" }),
      nostrWire: {
        publishDm: async () => ({
          ok: true,
          eventId: "evt-nostr-1",
          successCount: 1,
          totalRelays: 1,
        }),
        subscribeInbound: () => () => undefined,
      },
    });
    // Bypass session-signing residue — inject via wire path's resolvePrivateKeyHex only
    // by patching send through a temporary session key mirror.
    const { setSessionSigningKey, clearSessionSigningKey } = await import(
      "../auth/session-signing-key"
    );
    setSessionSigningKey("lab", sk as import("@dweb/crypto/private-key-hex").PrivateKeyHex);
    expect(ports.resolveProtocolId()).toBe("nostr");

    try {
      const sent = await ports.sendDm({
        conversationId: peer,
        body: "nostr hello",
        carrier: "nostr",
      });
      expect(sent.ok).toBe(true);
      expect(sent.deliveryStatus).toBe("accepted");
      expect(sent.messageId).toBe("evt-nostr-1");
      expect(invoke).toHaveBeenCalledWith(
        expect.objectContaining({ method: "insertMessage" }),
      );
      expect(invoke).toHaveBeenCalledWith(
        expect.objectContaining({ method: "upsertConversation" }),
      );
    } finally {
      clearSessionSigningKey("lab");
    }
  });

  it("sends private_dc via prepareT3Outbound + injectable home deliver + ACK", async () => {
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      if (request.method === "prepareT3Outbound") {
        return {
          ok: true,
          data: {
            clientMessageId: "c1",
            conversationId: "peer-1",
            envelope: "env-1",
            status: "sending",
          },
        };
      }
      if (request.method === "completeT3HomeAck") {
        expect(request.payload).toMatchObject({
          clientMessageId: "c1",
          homeMessageId: "h1",
        });
        return { ok: true };
      }
      // K59 — durable outbox around deliver (enqueue before · remove on accepted).
      if (request.method === "enqueueOutbox" || request.method === "removeOutbox") {
        return { ok: true };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const deliverHomeEnvelope = vi.fn(async () => ({
      id: "h1",
      status: "accepted",
      sentAtUnixMs: 99,
    }));

    const ports = createNativePrivateTrustHomePorts({
      host: createHost(invoke),
      profileId: "lab",
      preferPrivateDc: true,
      deliverHomeEnvelope,
    });

    const sent = await ports.sendDm({
      conversationId: "peer-1",
      body: "sealed hello",
      carrier: "private_dc",
    });
    expect(sent.ok).toBe(true);
    expect(sent.messageId).toBe("h1");
    expect(sent.deliveryStatus).toBe("accepted");
    expect(deliverHomeEnvelope).toHaveBeenCalledOnce();
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({ method: "enqueueOutbox" }),
    );
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({ method: "removeOutbox" }),
    );
  });

  it("K39 listMessages / ensurePeerConversation go through DmStorePorts", async () => {
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      if (request.method === "getThread") {
        // Engine page is DESC (newest first) — face must reverse to chronological ASC.
        return {
          ok: true,
          data: [
            {
              event_id: "e2",
              conversation_id: "peer-1",
              sender_pubkey: "aa".repeat(32),
              recipient_pubkey: "bb".repeat(32),
              plaintext: "newer",
              kind: 1,
              created_at: 2,
              received_at: 20,
              is_outgoing: true,
              reply_to_event_id: null,
              has_attachment: false,
            },
            {
              event_id: "e1",
              conversation_id: "peer-1",
              sender_pubkey: "aa".repeat(32),
              recipient_pubkey: "bb".repeat(32),
              plaintext: "older",
              kind: 1,
              created_at: 1,
              received_at: 10,
              is_outgoing: false,
              reply_to_event_id: null,
              has_attachment: false,
            },
          ],
        };
      }
      if (request.method === "upsertConversation") {
        expect(request.payload).toMatchObject({
          id: "peer-1",
          peer_pubkey: "peer-1",
          unread_count: 0,
        });
        return { ok: true };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const ports = createNativePrivateTrustHomePorts({
      host: createHost(invoke),
      profileId: "lab",
      preferPrivateDc: true,
      deliverHomeEnvelope: async () => ({ id: "unused" }),
    });

    await ports.ensurePeerConversation?.("peer-1");
    const thread = await ports.listMessages("peer-1");
    expect(thread.map((row) => row.id)).toEqual(["e1", "e2"]);
    expect(thread).toEqual([
      {
        id: "e1",
        conversationId: "peer-1",
        body: "older",
        direction: "in",
        sentAtUnixMs: 10,
        deliveryStatus: "accepted",
      },
      {
        id: "e2",
        conversationId: "peer-1",
        body: "newer",
        direction: "out",
        sentAtUnixMs: 20,
        deliveryStatus: "accepted",
      },
    ]);
    expect(invoke).toHaveBeenCalledWith(expect.objectContaining({
      engine: "dm",
      method: "upsertConversation",
    }));
    expect(invoke).toHaveBeenCalledWith(expect.objectContaining({
      engine: "dm",
      method: "getThread",
    }));
  });

  it("K53 markConversationUnread goes through DmStorePorts", async () => {
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      if (request.method === "markConversationUnread") {
        expect(request.payload).toEqual({ conversationId: "peer-1" });
        return { ok: true, data: { marked: true } };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const ports = createNativePrivateTrustHomePorts({
      host: createHost(invoke),
      profileId: "lab",
      preferPrivateDc: true,
      deliverHomeEnvelope: async () => ({ id: "unused" }),
    });
    await ports.markConversationUnread?.("peer-1");
    expect(invoke).toHaveBeenCalledWith(expect.objectContaining({
      engine: "dm",
      method: "markConversationUnread",
      payload: { conversationId: "peer-1" },
    }));
  });

  it("K55 listConversations enriches CRM rows from DmStore without adding dm-only peers", async () => {
    const peer = "e".repeat(64);
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      if (request.method === "listRelationshipEdges") {
        return {
          ok: true,
          data: [
            {
              profile_id: "lab",
              peer_pubkey: peer,
              state: "trusted",
              trust_tier: null,
              updated_at: 10,
            },
          ],
        };
      }
      if (request.engine === "dm" && request.method === "listConversations") {
        return {
          ok: true,
          data: [
            {
              id: peer,
              peer_pubkey: peer,
              last_event_id: "e9",
              last_message_at: 42,
              last_plaintext_preview: "kernel preview",
              unread_count: 4,
            },
            {
              id: "dm-only-peer",
              peer_pubkey: "dm-only-peer",
              last_plaintext_preview: "should not appear",
              unread_count: 9,
              last_message_at: 99,
            },
          ],
        };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const ports = createNativePrivateTrustHomePorts({
      host: createHost(invoke),
      profileId: "lab",
      preferPrivateDc: true,
      deliverHomeEnvelope: async () => ({ id: "unused" }),
    });
    const rows = await ports.listConversations();
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      id: peer,
      preview: "kernel preview",
      updatedAtUnixMs: 42,
      unreadCount: 4,
    });
  });

  it("K52 listUnreadConversationIds filters DmStore unread_count", async () => {
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      if (request.method === "listConversations") {
        return {
          ok: true,
          data: [
            {
              id: "peer-1",
              peer_pubkey: "peer-1",
              unread_count: 2,
              last_message_at: 1,
            },
            {
              id: "peer-2",
              peer_pubkey: "peer-2",
              unread_count: 0,
              last_message_at: 2,
            },
          ],
        };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const ports = createNativePrivateTrustHomePorts({
      host: createHost(invoke),
      profileId: "lab",
      preferPrivateDc: true,
      deliverHomeEnvelope: async () => ({ id: "unused" }),
    });
    expect(await ports.listUnreadConversationIds?.()).toEqual(["peer-1"]);
    expect(invoke).toHaveBeenCalledWith(expect.objectContaining({
      engine: "dm",
      method: "listConversations",
    }));
  });

  it("K51 getConversation goes through DmStorePorts and maps unread", async () => {
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      if (request.method === "getConversation") {
        expect(request.payload).toEqual({ conversationId: "peer-1" });
        return {
          ok: true,
          data: {
            id: "peer-1",
            peer_pubkey: "peer-1",
            last_event_id: "evt-9",
            last_message_at: 99,
            last_plaintext_preview: "hi",
            unread_count: 3,
          },
        };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const ports = createNativePrivateTrustHomePorts({
      host: createHost(invoke),
      profileId: "lab",
      preferPrivateDc: true,
      deliverHomeEnvelope: async () => ({ id: "unused" }),
    });
    const row = await ports.getConversation?.("peer-1");
    expect(row).toEqual({
      id: "peer-1",
      peerLabel: "peer-1",
      preview: "hi",
      updatedAtUnixMs: 99,
      unreadCount: 3,
    });
    expect(invoke).toHaveBeenCalledWith(expect.objectContaining({
      engine: "dm",
      method: "getConversation",
    }));
  });

  it("K44 markConversationRead goes through DmStorePorts", async () => {
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      if (request.method === "markConversationRead") {
        expect(request.payload).toEqual({ conversationId: "peer-1" });
        return { ok: true, data: { marked: true } };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const ports = createNativePrivateTrustHomePorts({
      host: createHost(invoke),
      profileId: "lab",
      preferPrivateDc: true,
      deliverHomeEnvelope: async () => ({ id: "unused" }),
    });
    await ports.markConversationRead?.("peer-1");
    expect(invoke).toHaveBeenCalledWith(expect.objectContaining({
      engine: "dm",
      method: "markConversationRead",
      payload: { conversationId: "peer-1" },
    }));
  });

  it("K50/K60 clearLocalHistory / deleteLocalMessage tombstone then delete via DmStore", async () => {
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      if (request.method === "getThread") {
        return {
          ok: true,
          data: [
            {
              event_id: "evt-a",
              conversation_id: "peer-1",
              plaintext: "a",
              is_outgoing: true,
              created_at: 1,
              received_at: 1,
            },
            {
              event_id: "evt-b",
              conversation_id: "peer-1",
              plaintext: "b",
              is_outgoing: false,
              created_at: 2,
              received_at: 2,
            },
          ],
        };
      }
      if (
        request.method === "deleteMessages"
        || request.method === "deleteMessage"
        || request.method === "insertTombstones"
        || request.method === "insertTombstone"
      ) {
        return { ok: true };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const ports = createNativePrivateTrustHomePorts({
      host: createHost(invoke),
      profileId: "lab",
      preferPrivateDc: true,
      deliverHomeEnvelope: async () => ({ id: "unused" }),
    });
    await ports.clearLocalHistory?.("peer-1");
    expect(invoke).toHaveBeenCalledWith(expect.objectContaining({
      engine: "dm",
      method: "insertTombstones",
    }));
    expect(invoke).toHaveBeenCalledWith(expect.objectContaining({
      engine: "dm",
      method: "deleteMessages",
      payload: { eventIds: ["evt-a", "evt-b"] },
    }));
    await ports.deleteLocalMessage?.({ conversationId: "peer-1", messageId: "evt-z" });
    expect(invoke).toHaveBeenCalledWith(expect.objectContaining({
      engine: "dm",
      method: "insertTombstone",
      payload: expect.objectContaining({ event_id: "evt-z", profile_id: "lab" }),
    }));
    expect(invoke).toHaveBeenCalledWith(expect.objectContaining({
      engine: "dm",
      method: "deleteMessage",
      payload: { eventId: "evt-z" },
    }));
  });

  it("K57 receiveInboundEnvelopes batches sealed T3 via privateTrust.persistT3Inbound", async () => {
    const t3Envelope = (() => {
      const bytes = new Uint8Array(24);
      bytes[0] = 0x54;
      bytes[1] = 0x33;
      bytes[2] = 0x01;
      return btoa(String.fromCharCode(...bytes));
    })();
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      if (request.method === "persistT3Inbound") {
        const payload = request.payload as {
          conversationId: string;
          peerPubkey: string;
          envelope: string;
          eventId?: string;
        };
        return {
          ok: true,
          data: {
            eventId: payload.eventId ?? `auto-${payload.envelope.slice(0, 8)}`,
            conversationId: payload.conversationId,
            plaintext: "opened",
          },
        };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const ports = createNativePrivateTrustHomePorts({
      host: createHost(invoke),
      profileId: "lab",
      preferPrivateDc: true,
      deliverHomeEnvelope: async () => ({ id: "unused" }),
    });
    const out = await ports.receiveInboundEnvelopes?.({
      conversationId: "peer-1",
      peerPubkey: "peer-1",
      envelopes: [
        { envelope: t3Envelope, eventId: "e-a" },
        { envelope: t3Envelope },
      ],
    });
    expect(out).toEqual([
      { eventId: "e-a", conversationId: "peer-1", plaintext: "opened" },
      { eventId: `auto-${t3Envelope.slice(0, 8)}`, conversationId: "peer-1", plaintext: "opened" },
    ]);
    expect(invoke).toHaveBeenCalledTimes(2);
  });

  it("K49 persistT3Inbound sealed → package helper; plaintext → dm.insertMessage", async () => {
    const t3Envelope = (() => {
      const bytes = new Uint8Array(24);
      bytes[0] = 0x54;
      bytes[1] = 0x33;
      bytes[2] = 0x01;
      return btoa(String.fromCharCode(...bytes));
    })();
    const invoke = vi.fn(async (request: EngineInvokeRequest) => {
      if (request.method === "persistT3Inbound") {
        expect(request.engine).toBe("privateTrust");
        expect(request.payload).toEqual({
          conversationId: "peer-1",
          peerPubkey: "peer-1",
          envelope: t3Envelope,
          eventId: "evt-in-1",
        });
        return {
          ok: true,
          data: {
            eventId: "evt-in-1",
            conversationId: "peer-1",
            plaintext: "hello inbound",
          },
        };
      }
      if (
        request.method === "insertMessage"
        || request.method === "upsertConversation"
        || request.method === "getConversation"
        || request.method === "markConversationUnread"
      ) {
        if (request.method === "getConversation") {
          return { ok: true, data: null };
        }
        return { ok: true };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const ports = createNativePrivateTrustHomePorts({
      host: createHost(invoke),
      profileId: "lab",
      preferPrivateDc: true,
      deliverHomeEnvelope: async () => ({ id: "unused" }),
    });
    const sealed = await ports.persistT3Inbound?.({
      conversationId: "peer-1",
      peerPubkey: "peer-1",
      envelope: t3Envelope,
      eventId: "evt-in-1",
    });
    expect(sealed).toEqual({
      eventId: "evt-in-1",
      conversationId: "peer-1",
      plaintext: "hello inbound",
    });
    expect(invoke).toHaveBeenCalledWith(expect.objectContaining({
      engine: "privateTrust",
      method: "persistT3Inbound",
    }));

    const plain = await ports.persistT3Inbound?.({
      conversationId: "aa".repeat(32),
      peerPubkey: "aa".repeat(32),
      envelope: "carrier fanout hello",
      eventId: "evt-plain-1",
    });
    expect(plain).toEqual({
      eventId: "evt-plain-1",
      conversationId: "aa".repeat(32),
      plaintext: "carrier fanout hello",
    });
    expect(invoke).toHaveBeenCalledWith(expect.objectContaining({
      engine: "dm",
      method: "insertMessage",
    }));
  });
});
