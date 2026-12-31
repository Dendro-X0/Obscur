/**
 * MB1b — collapse duplicate thread rows by message id (first wins).
 * Lab Nostr redelivery + persist without IGNORE was spawning history ghosts.
 * ≠ Soft L3 invent · ≠ delivered invent · ≠ media upload Pass.
 */

export type DedupeThreadMessageRow = Readonly<{
  id: string;
}>;

export const dedupeThreadMessages = <T extends DedupeThreadMessageRow>(
  rows: ReadonlyArray<T>,
): T[] => {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const row of rows) {
    const id = row.id.trim();
    if (!id || seen.has(id)) {
      continue;
    }
    seen.add(id);
    out.push(row);
  }
  return out;
};
