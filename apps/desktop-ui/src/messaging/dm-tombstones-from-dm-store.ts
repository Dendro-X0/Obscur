/**
 * K60 — DmTombstonesPorts as thin adapter over DmStorePorts (subtract parallel host invoke).
 * Soft L3 invent / peer remote wipe not claimed.
 */

import type { DmStorePorts } from "./dm-store-ports";
import type { DmTombstoneRow, DmTombstonesPorts } from "../settings/dm-tombstones-ports";

export const createDmTombstonesPortsFromDmStore = (
  dmStore: Pick<DmStorePorts, "listTombstones">,
): DmTombstonesPorts => ({
  list: async () => {
    const rows = await dmStore.listTombstones();
    return rows.map((row): DmTombstoneRow => ({
      eventId: row.eventId,
      deletedAt: row.deletedAt,
      deletedBy: row.deletedBy,
    }));
  },
});
