import type { DrSessionMetaPorts } from "./dr-session-meta-ports";

/** Lab — empty DR session meta list. */
export const createLabDrSessionMetaPorts = (): DrSessionMetaPorts => ({
  listMeta: async () => [],
});
