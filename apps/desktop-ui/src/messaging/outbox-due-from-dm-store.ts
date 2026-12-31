/**
 * K59 — OutboxDuePorts as thin adapter over DmStorePorts (subtract parallel host invoke).
 * Soft L3 invent / delivered invent not claimed.
 */

import type { DmStorePorts } from "./dm-store-ports";
import type { OutboxDuePorts, OutboxDueRow } from "../settings/outbox-due-ports";

export const createOutboxDuePortsFromDmStore = (
  dmStore: Pick<DmStorePorts, "listOutboxDue" | "bumpOutboxAttempt" | "removeOutbox">,
): OutboxDuePorts => ({
  listDue: async () => {
    const rows = await dmStore.listOutboxDue();
    return rows.map((row): OutboxDueRow => ({
      messageEventId: row.messageEventId,
      conversationId: row.conversationId,
      nextAttemptAt: row.nextAttemptAt,
      attemptCount: row.attemptCount,
      lastError: row.lastError,
    }));
  },
  bumpRetry: async ({ messageEventId, nextAttemptAt, lastError }) => {
    await dmStore.bumpOutboxAttempt({
      messageEventId,
      nextAttemptAt,
      lastError: lastError ?? null,
    });
  },
  remove: async (messageEventId) => {
    await dmStore.removeOutbox(messageEventId);
  },
});
