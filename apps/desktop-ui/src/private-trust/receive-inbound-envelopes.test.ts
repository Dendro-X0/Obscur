/**
 * K57 — batch inbound persist helper.
 */
import { describe, expect, it, vi } from "vitest";
import { receiveInboundEnvelopes } from "./receive-inbound-envelopes";

describe("receiveInboundEnvelopes (K57)", () => {
  it("persists each non-empty envelope via persistT3Inbound", async () => {
    const persistT3Inbound = vi.fn(async ({ envelope, eventId }) => ({
      eventId: eventId ?? `id-${envelope}`,
      conversationId: "peer-a",
      plaintext: envelope,
    }));
    const out = await receiveInboundEnvelopes({
      persistT3Inbound,
      conversationId: "peer-a",
      peerPubkey: "peer-a",
      envelopes: [
        { envelope: "env-1", eventId: "e1" },
        { envelope: "  " },
        { envelope: "env-2" },
      ],
    });
    expect(persistT3Inbound).toHaveBeenCalledTimes(2);
    expect(out).toEqual([
      { eventId: "e1", conversationId: "peer-a", plaintext: "env-1" },
      { eventId: "id-env-2", conversationId: "peer-a", plaintext: "env-2" },
    ]);
  });

  it("rejects empty conversation / peer", async () => {
    const persistT3Inbound = vi.fn();
    await expect(receiveInboundEnvelopes({
      persistT3Inbound,
      conversationId: "  ",
      peerPubkey: "peer",
      envelopes: [],
    })).rejects.toThrow(/Conversation id/);
    await expect(receiveInboundEnvelopes({
      persistT3Inbound,
      conversationId: "c",
      peerPubkey: "",
      envelopes: [],
    })).rejects.toThrow(/Peer pubkey/);
  });
});
