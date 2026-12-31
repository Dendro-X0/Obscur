import type { OutboxDuePorts } from "./outbox-due-ports";

/** Lab — empty outbox due list · bump/remove no-op. */
export const createLabOutboxDuePorts = (): OutboxDuePorts => ({
  listDue: async () => [],
  bumpRetry: async () => undefined,
  remove: async () => undefined,
});
