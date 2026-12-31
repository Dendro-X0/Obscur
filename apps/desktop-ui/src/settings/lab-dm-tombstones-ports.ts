import type { DmTombstonesPorts } from "./dm-tombstones-ports";

/** Lab — empty tombstone list. */
export const createLabDmTombstonesPorts = (): DmTombstonesPorts => ({
  list: async () => [],
});
