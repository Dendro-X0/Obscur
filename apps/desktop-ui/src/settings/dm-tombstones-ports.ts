/**
 * R27 — remaster DM tombstones (read-only).
 * Soft L3 / Continuity invent not claimed.
 */

export type DmTombstoneRow = Readonly<{
  eventId: string;
  deletedAt: number;
  deletedBy: string;
}>;

export type DmTombstonesPorts = Readonly<{
  /** Read-only delete markers via dm.listTombstones (K16). */
  list: () => Promise<ReadonlyArray<DmTombstoneRow>>;
}>;
