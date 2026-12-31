/**
 * K59 — T3 send outbox enqueue / reconcile.
 */
import { describe, expect, it, vi } from "vitest";
import {
  reconcileOutboxAfterT3Send,
  wrapDeliverHomeEnvelopeWithOutbox,
} from "./wire-t3-send-outbox";

describe("wireT3SendOutbox (K59)", () => {
  it("enqueues before deliver and bumps on deliver throw", async () => {
    const enqueueOutbox = vi.fn(async () => undefined);
    const bumpOutboxAttempt = vi.fn(async () => undefined);
    const removeOutbox = vi.fn(async () => undefined);
    const deliver = wrapDeliverHomeEnvelopeWithOutbox({
      profileId: "lab-a",
      deliverHomeEnvelope: async () => {
        throw new Error("home down");
      },
      outbox: { enqueueOutbox, bumpOutboxAttempt, removeOutbox },
      nowMs: () => 1000,
      retryDelayMs: 500,
    });
    await expect(deliver({
      conversationId: "peer1",
      envelope: "env",
      clientMessageId: "cid-1",
    })).rejects.toThrow(/home down/);
    expect(enqueueOutbox).toHaveBeenCalledWith(expect.objectContaining({
      message_event_id: "cid-1",
      profile_id: "lab-a",
      conversation_id: "peer1",
    }));
    expect(bumpOutboxAttempt).toHaveBeenCalledWith({
      messageEventId: "cid-1",
      nextAttemptAt: 1500,
      lastError: "home down",
    });
  });

  it("reconcile removes on accepted and bumps on failed", async () => {
    const enqueueOutbox = vi.fn(async () => undefined);
    const bumpOutboxAttempt = vi.fn(async () => undefined);
    const removeOutbox = vi.fn(async () => undefined);
    const outbox = { enqueueOutbox, bumpOutboxAttempt, removeOutbox };
    await reconcileOutboxAfterT3Send({
      outbox,
      result: {
        messageId: "home-1",
        clientMessageId: "cid-ok",
        deliveryStatus: "accepted",
        sentAtUnixMs: 1,
      },
    });
    expect(removeOutbox).toHaveBeenCalledWith("cid-ok");
    await reconcileOutboxAfterT3Send({
      outbox,
      result: {
        messageId: "home-2",
        clientMessageId: "cid-fail",
        deliveryStatus: "failed",
        sentAtUnixMs: 1,
      },
      nowMs: () => 2000,
      retryDelayMs: 100,
    });
    expect(bumpOutboxAttempt).toHaveBeenCalledWith({
      messageEventId: "cid-fail",
      nextAttemptAt: 2100,
      lastError: "Home ACK failed",
    });
  });
});
