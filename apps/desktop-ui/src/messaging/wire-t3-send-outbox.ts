/**
 * K59 — enqueue outbox around T3 home deliver; remove on accepted · bump on fail.
 * Home ACK accepted ≠ delivered invent · Soft L3 invent not claimed.
 */

import type { DmEnqueueOutboxPayload } from "@obscur/engine-contracts";
import type {
  DeliverHomeEnvelope,
  HomeEnvelopeAck,
  SendPrivateTrustT3ViaHostResult,
} from "@obscur/private-trust-engine";

export type T3SendOutboxPorts = Readonly<{
  enqueueOutbox: (payload: DmEnqueueOutboxPayload) => Promise<void>;
  bumpOutboxAttempt: (params: Readonly<{
    messageEventId: string;
    nextAttemptAt: number;
    lastError?: string | null;
  }>) => Promise<void>;
  removeOutbox: (messageEventId: string) => Promise<void>;
}>;

const DEFAULT_RETRY_MS = 60_000;

/** Wrap home deliver to enqueue before attempt (≠ delivered invent). */
export const wrapDeliverHomeEnvelopeWithOutbox = (params: Readonly<{
  profileId: string;
  deliverHomeEnvelope: DeliverHomeEnvelope;
  outbox: T3SendOutboxPorts;
  nowMs?: () => number;
  retryDelayMs?: number;
}>): DeliverHomeEnvelope => {
  const now = params.nowMs ?? (() => Date.now());
  const retryDelayMs = params.retryDelayMs ?? DEFAULT_RETRY_MS;
  return async (row): Promise<HomeEnvelopeAck> => {
    const messageEventId = row.clientMessageId.trim();
    if (messageEventId) {
      await params.outbox.enqueueOutbox({
        message_event_id: messageEventId,
        profile_id: params.profileId,
        conversation_id: row.conversationId,
        next_attempt_at: now(),
        attempt_count: 0,
        last_error: null,
      });
    }
    try {
      return await params.deliverHomeEnvelope(row);
    } catch (error) {
      if (messageEventId) {
        await params.outbox.bumpOutboxAttempt({
          messageEventId,
          nextAttemptAt: now() + retryDelayMs,
          lastError: error instanceof Error ? error.message : String(error),
        });
      }
      throw error;
    }
  };
};

/** After T3 send result: remove on accepted · bump on failed (≠ delivered invent). */
export const reconcileOutboxAfterT3Send = async (params: Readonly<{
  outbox: T3SendOutboxPorts;
  result: SendPrivateTrustT3ViaHostResult;
  nowMs?: () => number;
  retryDelayMs?: number;
}>): Promise<void> => {
  const id = params.result.clientMessageId.trim();
  if (!id) {
    return;
  }
  const now = params.nowMs ?? (() => Date.now());
  const retryDelayMs = params.retryDelayMs ?? DEFAULT_RETRY_MS;
  if (params.result.deliveryStatus === "accepted") {
    await params.outbox.removeOutbox(id);
    return;
  }
  await params.outbox.bumpOutboxAttempt({
    messageEventId: id,
    nextAttemptAt: now() + retryDelayMs,
    lastError: "Home ACK failed",
  });
};
