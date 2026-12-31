import { describe, expect, it, vi } from "vitest";
import type { HostEnginePort } from "@obscur/engine-contracts";
import { createNativeDmStorePorts } from "./native-dm-store-ports";

describe("createNativeDmStorePorts (K38)", () => {
  it("listConversations / getThread map snake_case wire", async () => {
    const invoke = vi.fn(async (request: { method: string }) => {
      if (request.method === "listConversations") {
        return {
          ok: true,
          data: [{
            id: "peer1",
            peer_pubkey: "bb".repeat(32),
            last_event_id: "e1",
            last_message_at: 9,
            last_plaintext_preview: "hi",
            unread_count: 2,
          }],
        };
      }
      if (request.method === "getThread") {
        return {
          ok: true,
          data: [{
            event_id: "e1",
            conversation_id: "peer1",
            sender_pubkey: "aa".repeat(32),
            recipient_pubkey: "bb".repeat(32),
            plaintext: "hi",
            kind: 1,
            created_at: 1,
            received_at: 2,
            is_outgoing: true,
            reply_to_event_id: null,
            has_attachment: false,
          }],
        };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeDmStorePorts({ host, profileId: "lab-a" });
    const conversations = await ports.listConversations();
    expect(conversations).toEqual([{
      id: "peer1",
      peerPubkey: "bb".repeat(32),
      lastEventId: "e1",
      lastMessageAt: 9,
      lastPlaintextPreview: "hi",
      unreadCount: 2,
    }]);
    const thread = await ports.getThread({ conversationId: "peer1" });
    expect(thread[0]).toMatchObject({ eventId: "e1", plaintext: "hi", isOutgoing: true });
  });

  it("insertMessage / upsertConversation invoke K37 builders", async () => {
    const invoke = vi.fn(async () => ({ ok: true, data: { inserted: true } }));
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeDmStorePorts({ host, profileId: "lab-a" });
    await ports.insertMessage({
      event_id: "e1",
      profile_id: "lab-a",
      conversation_id: "peer1",
      sender_pubkey: "aa".repeat(32),
      recipient_pubkey: "bb".repeat(32),
      plaintext: "hi",
      kind: 1,
      created_at: 1,
      received_at: 2,
      is_outgoing: true,
      reply_to_event_id: null,
      has_attachment: false,
    });
    await ports.upsertConversation({
      id: "peer1",
      profile_id: "lab-a",
      peer_pubkey: "bb".repeat(32),
      unread_count: 0,
    });
    expect(invoke).toHaveBeenCalledTimes(2);
    expect(invoke.mock.calls[0]![0]).toMatchObject({
      engine: "dm",
      method: "insertMessage",
    });
    expect(invoke.mock.calls[1]![0]).toMatchObject({
      engine: "dm",
      method: "upsertConversation",
    });
  });

  it("K47 getConversation invokes builder and maps null", async () => {
    const invoke = vi.fn(async () => ({ ok: true, data: null }));
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeDmStorePorts({ host, profileId: "lab-a" });
    expect(await ports.getConversation("missing")).toBeNull();
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "dm",
        method: "getConversation",
        payload: { conversationId: "missing" },
      }),
    );
  });

  it("K43 markConversationRead invokes builder", async () => {
    const invoke = vi.fn(async () => ({ ok: true, data: { marked: true } }));
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeDmStorePorts({ host, profileId: "lab-a", windowLabel: "main" });
    await ports.markConversationRead("peer1");
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "dm",
        method: "markConversationRead",
        scope: { profileId: "lab-a", windowLabel: "main" },
        payload: { conversationId: "peer1" },
      }),
    );
  });

  it("K53 markConversationUnread invokes builder", async () => {
    const invoke = vi.fn(async () => ({ ok: true, data: { marked: true } }));
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeDmStorePorts({ host, profileId: "lab-a" });
    await ports.markConversationUnread("peer1");
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "dm",
        method: "markConversationUnread",
        payload: { conversationId: "peer1" },
      }),
    );
  });

  it("K50 deleteMessage / deleteMessages invoke builders", async () => {
    const invoke = vi.fn(async () => ({ ok: true }));
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeDmStorePorts({ host, profileId: "lab-a" });
    await ports.deleteMessage("evt-1");
    await ports.deleteMessages(["evt-2", "evt-3"]);
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "dm",
        method: "deleteMessage",
        payload: { eventId: "evt-1" },
      }),
    );
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "dm",
        method: "deleteMessages",
        payload: { eventIds: ["evt-2", "evt-3"] },
      }),
    );
  });

  it("K58 enqueueOutbox / getOutbox invoke builders and map wire", async () => {
    const invoke = vi.fn(async (request: { method: string }) => {
      if (request.method === "enqueueOutbox") {
        return { ok: true, data: { enqueued: true } };
      }
      if (request.method === "getOutbox") {
        return {
          ok: true,
          data: {
            message_event_id: "evt-out",
            profile_id: "lab-a",
            conversation_id: "peer1",
            next_attempt_at: 100,
            attempt_count: 2,
            last_error: "retry",
          },
        };
      }
      return { ok: false, errorMessage: `unexpected ${request.method}` };
    });
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeDmStorePorts({ host, profileId: "lab-a" });
    await ports.enqueueOutbox({
      message_event_id: "evt-out",
      profile_id: "lab-a",
      conversation_id: "peer1",
      next_attempt_at: 100,
      attempt_count: 0,
      last_error: null,
    });
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        engine: "dm",
        method: "enqueueOutbox",
        payload: expect.objectContaining({ message_event_id: "evt-out" }),
      }),
    );
    const row = await ports.getOutbox("evt-out");
    expect(row).toEqual({
      messageEventId: "evt-out",
      profileId: "lab-a",
      conversationId: "peer1",
      nextAttemptAt: 100,
      attemptCount: 2,
      lastError: "retry",
    });
  });

  it("K59 listOutboxDue / bumpOutboxAttempt / removeOutbox invoke builders", async () => {
    const invoke = vi.fn(async (request: { method: string }) => {
      if (request.method === "listOutboxDue") {
        return {
          ok: true,
          data: [{
            message_event_id: "evt-due",
            profile_id: "lab-a",
            conversation_id: "peer1",
            next_attempt_at: 5,
            attempt_count: 1,
            last_error: null,
          }],
        };
      }
      return { ok: true };
    });
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeDmStorePorts({ host, profileId: "lab-a" });
    const due = await ports.listOutboxDue({ nowMs: 9, limit: 10 });
    expect(due[0]?.messageEventId).toBe("evt-due");
    await ports.bumpOutboxAttempt({
      messageEventId: "evt-due",
      nextAttemptAt: 99,
      lastError: "retry",
    });
    await ports.removeOutbox("evt-due");
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({ method: "listOutboxDue" }),
    );
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        method: "bumpOutboxAttempt",
        payload: expect.objectContaining({ messageEventId: "evt-due", nextAttemptAt: 99 }),
      }),
    );
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({
        method: "removeOutbox",
        payload: { messageEventId: "evt-due" },
      }),
    );
  });

  it("K60 listTombstones / insertTombstone(s) / deleteAllTombstones invoke builders", async () => {
    const invoke = vi.fn(async (request: { method: string }) => {
      if (request.method === "listTombstones") {
        return {
          ok: true,
          data: [{
            event_id: "t1",
            profile_id: "lab-a",
            deleted_at: 11,
            deleted_by: "local",
          }],
        };
      }
      return { ok: true };
    });
    const host = { invoke } as unknown as HostEnginePort;
    const ports = createNativeDmStorePorts({ host, profileId: "lab-a" });
    const rows = await ports.listTombstones();
    expect(rows).toEqual([{
      eventId: "t1",
      profileId: "lab-a",
      deletedAt: 11,
      deletedBy: "local",
    }]);
    await ports.insertTombstone({
      event_id: "t2",
      profile_id: "lab-a",
      deleted_at: 12,
      deleted_by: "local",
    });
    await ports.insertTombstones([{
      event_id: "t3",
      profile_id: "lab-a",
      deleted_at: 13,
      deleted_by: "local",
    }]);
    await ports.deleteAllTombstones();
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({ method: "insertTombstone" }),
    );
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({ method: "insertTombstones" }),
    );
    expect(invoke).toHaveBeenCalledWith(
      expect.objectContaining({ method: "deleteAllTombstones" }),
    );
  });
});
