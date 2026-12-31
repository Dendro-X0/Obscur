/**
 * R94 — local vault index sort polish.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ productionDhtPass · ≠ FTS invent.
 */

import type { VaultMediaIndexRow } from "./vault-media-index-ports";

export type VaultMediaIndexSort =
  | "name-asc"
  | "name-desc"
  | "newest"
  | "oldest";

export const VAULT_MEDIA_INDEX_SORTS: ReadonlyArray<VaultMediaIndexSort> = [
  "name-asc",
  "name-desc",
  "newest",
  "oldest",
];

export const nextVaultMediaIndexSort = (
  current: VaultMediaIndexSort,
): VaultMediaIndexSort => {
  const index = VAULT_MEDIA_INDEX_SORTS.indexOf(current);
  return VAULT_MEDIA_INDEX_SORTS[(index + 1) % VAULT_MEDIA_INDEX_SORTS.length]!;
};

export const vaultMediaIndexSortLabel = (mode: VaultMediaIndexSort): string => {
  switch (mode) {
    case "name-asc":
      return "Name A–Z";
    case "name-desc":
      return "Name Z–A";
    case "newest":
      return "Newest";
    case "oldest":
      return "Oldest";
  }
};

export const sortVaultMediaIndexRows = (
  rows: ReadonlyArray<VaultMediaIndexRow>,
  mode: VaultMediaIndexSort,
): ReadonlyArray<VaultMediaIndexRow> => {
  const sorted = [...rows];
  sorted.sort((a, b) => {
    switch (mode) {
      case "name-asc":
        return a.fileName.localeCompare(b.fileName);
      case "name-desc":
        return b.fileName.localeCompare(a.fileName);
      case "newest":
        return b.savedAtUnixMs - a.savedAtUnixMs;
      case "oldest":
        return a.savedAtUnixMs - b.savedAtUnixMs;
    }
  });
  return sorted;
};
