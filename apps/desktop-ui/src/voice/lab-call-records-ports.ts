import type { CallRecordsPorts } from "./call-records-ports";

/** Lab — empty call history. */
export const createLabCallRecordsPorts = (): CallRecordsPorts => ({
  listRecords: async () => [],
});
