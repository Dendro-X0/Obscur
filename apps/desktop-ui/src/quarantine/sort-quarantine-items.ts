/**
 * R95 — local quarantine list sort polish.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ AV invent.
 */

import type { QuarantineItem } from "./ports";

export type QuarantineListSort =
  | "name-asc"
  | "name-desc"
  | "newest"
  | "oldest";

export const QUARANTINE_LIST_SORTS: ReadonlyArray<QuarantineListSort> = [
  "name-asc",
  "name-desc",
  "newest",
  "oldest",
];

export const nextQuarantineListSort = (
  current: QuarantineListSort,
): QuarantineListSort => {
  const index = QUARANTINE_LIST_SORTS.indexOf(current);
  return QUARANTINE_LIST_SORTS[(index + 1) % QUARANTINE_LIST_SORTS.length]!;
};

export const quarantineListSortLabel = (mode: QuarantineListSort): string => {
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

export const sortQuarantineItems = (
  items: ReadonlyArray<QuarantineItem>,
  mode: QuarantineListSort,
): ReadonlyArray<QuarantineItem> => {
  const sorted = [...items];
  sorted.sort((a, b) => {
    switch (mode) {
      case "name-asc":
        return a.fileName.localeCompare(b.fileName);
      case "name-desc":
        return b.fileName.localeCompare(a.fileName);
      case "newest":
        return b.attachedAtUnixMs - a.attachedAtUnixMs;
      case "oldest":
        return a.attachedAtUnixMs - b.attachedAtUnixMs;
    }
  });
  return sorted;
};
