/**
 * R28 / R30 — remaster outbox due (read + schedule retry / drop).
 * Soft L3 / delivered invent not claimed.
 */

export type OutboxDueRow = Readonly<{
  messageEventId: string;
  conversationId: string;
  nextAttemptAt: number;
  attemptCount: number;
  lastError: string | null;
}>;

export type OutboxDuePorts = Readonly<{
  /** Read-only due queue via dm.listOutboxDue (K18). */
  listDue: () => Promise<ReadonlyArray<OutboxDueRow>>;
  /** R30 — schedule next attempt via dm.bumpOutboxAttempt (K24). */
  bumpRetry: (params: Readonly<{
    messageEventId: string;
    nextAttemptAt: number;
    lastError?: string | null;
  }>) => Promise<void>;
  /** R30 — drop queue row via dm.removeOutbox (K24). ≠ delivered invent. */
  remove: (messageEventId: string) => Promise<void>;
}>;
