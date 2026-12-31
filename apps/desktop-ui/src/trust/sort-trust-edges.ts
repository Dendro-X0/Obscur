/**
 * R100 — local Trust CRM edge sort polish.
 * ≠ Soft L3 invent · ≠ Continuity invent.
 */

import type { TrustEdgeRow } from "./ports";

export type TrustEdgesSort =
  | "name-asc"
  | "name-desc"
  | "newest"
  | "oldest";

export const TRUST_EDGES_SORTS: ReadonlyArray<TrustEdgesSort> = [
  "name-asc",
  "name-desc",
  "newest",
  "oldest",
];

export const nextTrustEdgesSort = (
  current: TrustEdgesSort,
): TrustEdgesSort => {
  const index = TRUST_EDGES_SORTS.indexOf(current);
  return TRUST_EDGES_SORTS[(index + 1) % TRUST_EDGES_SORTS.length]!;
};

export const trustEdgesSortLabel = (mode: TrustEdgesSort): string => {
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

const edgeSortName = (row: TrustEdgeRow): string => (
  (row.displayLabel?.trim() || row.peerPubkey).toLowerCase()
);

export const sortTrustEdges = (
  rows: ReadonlyArray<TrustEdgeRow>,
  mode: TrustEdgesSort,
): ReadonlyArray<TrustEdgeRow> => {
  const sorted = [...rows];
  sorted.sort((a, b) => {
    switch (mode) {
      case "name-asc":
        return edgeSortName(a).localeCompare(edgeSortName(b));
      case "name-desc":
        return edgeSortName(b).localeCompare(edgeSortName(a));
      case "newest":
        return b.updatedAtUnixMs - a.updatedAtUnixMs;
      case "oldest":
        return a.updatedAtUnixMs - b.updatedAtUnixMs;
    }
  });
  return sorted;
};
