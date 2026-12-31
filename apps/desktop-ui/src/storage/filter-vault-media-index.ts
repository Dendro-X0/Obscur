/**
 * R72 — local vault index filter polish.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ productionDhtPass · ≠ FTS invent.
 */

import type { VaultMediaIndexRow } from "./vault-media-index-ports";

export const filterVaultMediaIndexRows = (
  rows: ReadonlyArray<VaultMediaIndexRow>,
  query: string,
): ReadonlyArray<VaultMediaIndexRow> => {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return rows;
  }
  return rows.filter((row) => {
    const haystack = [
      row.fileName,
      row.contentType,
      row.remoteUrl,
      row.relativePath ?? "",
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
};
