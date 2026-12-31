/**
 * K58 — inbound persist + refresh helper.
 */
import { describe, expect, it, vi } from "vitest";
import { applyInboundEnvelopesAndRefresh } from "./apply-inbound-envelopes-and-refresh";

describe("applyInboundEnvelopesAndRefresh (K58)", () => {
  it("persists then runs refresh callbacks", async () => {
    const persistT3Inbound = vi.fn(async ({ envelope }) => ({
      eventId: "e1",
      conversationId: "peer-a",
      plaintext: envelope,
    }));
    const refreshThread = vi.fn(async () => undefined);
    const refreshConversations = vi.fn(async () => undefined);
    const refreshUnread = vi.fn(async () => undefined);
    const out = await applyInboundEnvelopesAndRefresh({
      persistT3Inbound,
      conversationId: "peer-a",
      peerPubkey: "peer-a",
      envelopes: [{ envelope: "env-1" }],
      refreshThread,
      refreshConversations,
      refreshUnread,
    });
    expect(out).toEqual([{ eventId: "e1", conversationId: "peer-a", plaintext: "env-1" }]);
    expect(refreshThread).toHaveBeenCalledWith("peer-a");
    expect(refreshConversations).toHaveBeenCalledTimes(1);
    expect(refreshUnread).toHaveBeenCalledTimes(1);
  });
});
