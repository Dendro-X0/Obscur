import { describe, expect, it, vi } from "vitest";
import { persistCarrierPlaintextInbound } from "./persist-carrier-plaintext-inbound";

describe("persistCarrierPlaintextInbound", () => {
  it("inserts plaintext + upserts conversation", async () => {
    const insertMessage = vi.fn(async () => undefined);
    const upsertConversation = vi.fn(async () => undefined);
    const markConversationUnread = vi.fn(async () => undefined);
    const getConversation = vi.fn(async () => null);
    const dmStore = {
      insertMessage,
      upsertConversation,
      markConversationUnread,
      getConversation,
    } as unknown as Parameters<typeof persistCarrierPlaintextInbound>[0]["dmStore"];

    const out = await persistCarrierPlaintextInbound({
      dmStore,
      profileId: "default",
      conversationId: "aa".repeat(32),
      peerPubkey: "aa".repeat(32),
      plaintext: "carrier hello",
      eventId: "evt-1",
      selfPubkey: "bb".repeat(32),
    });

    expect(out).toEqual({
      eventId: "evt-1",
      conversationId: "aa".repeat(32),
      plaintext: "carrier hello",
    });
    expect(insertMessage).toHaveBeenCalledWith(expect.objectContaining({
      event_id: "evt-1",
      plaintext: "carrier hello",
      is_outgoing: false,
      kind: 4,
    }));
    expect(upsertConversation).toHaveBeenCalledWith(expect.objectContaining({
      id: "aa".repeat(32),
      last_plaintext_preview: "carrier hello",
    }));
    expect(markConversationUnread).toHaveBeenCalledWith("aa".repeat(32));
  });
});
