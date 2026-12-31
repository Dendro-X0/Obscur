import { describe, expect, it, vi } from "vitest";
import { createHostT3VoiceDeliver } from "./host-t3-voice-deliver";

describe("host T3 voice deliver (R5d)", () => {
  it("routes plaintext through sendViaHost", async () => {
    const sendViaHost = vi.fn(async () => ({
      messageId: "m1",
      clientMessageId: "c1",
      deliveryStatus: "accepted" as const,
      sentAtUnixMs: 1,
    }));
    const deliver = createHostT3VoiceDeliver({
      host: {} as never,
      profileId: "profile-1",
      deliverHomeEnvelope: async () => ({ id: "h1" }),
      sendViaHost,
    });
    await deliver({
      peerId: "bb".repeat(32),
      plaintext: "obscur.voice.signal.v1:{}",
    });
    expect(sendViaHost).toHaveBeenCalledWith(expect.objectContaining({
      conversationId: "bb".repeat(32),
      peerPubkey: "bb".repeat(32),
      plaintext: "obscur.voice.signal.v1:{}",
    }));
  });

  it("throws when home delivery failed", async () => {
    const deliver = createHostT3VoiceDeliver({
      host: {} as never,
      profileId: "profile-1",
      deliverHomeEnvelope: async () => ({ id: "h1" }),
      sendViaHost: async () => ({
        messageId: "m1",
        clientMessageId: "c1",
        deliveryStatus: "failed",
        sentAtUnixMs: 1,
      }),
    });
    await expect(deliver({
      peerId: "cc".repeat(32),
      plaintext: "x",
    })).rejects.toThrow(/voice_signal_home_delivery_failed/);
  });
});
