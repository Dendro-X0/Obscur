/**
 * R113 — local call records list sort polish.
 * ≠ Soft L3 invent · ≠ conference invent.
 */

import type { CallRecordRow } from "./call-records-ports";

export type CallRecordsListSort =
  | "newest"
  | "oldest"
  | "longest"
  | "shortest";

export const CALL_RECORDS_LIST_SORTS: ReadonlyArray<CallRecordsListSort> = [
  "newest",
  "oldest",
  "longest",
  "shortest",
];

export const nextCallRecordsListSort = (
  current: CallRecordsListSort,
): CallRecordsListSort => {
  const index = CALL_RECORDS_LIST_SORTS.indexOf(current);
  return CALL_RECORDS_LIST_SORTS[(index + 1) % CALL_RECORDS_LIST_SORTS.length]!;
};

export const callRecordsListSortLabel = (mode: CallRecordsListSort): string => {
  switch (mode) {
    case "newest":
      return "Newest";
    case "oldest":
      return "Oldest";
    case "longest":
      return "Longest";
    case "shortest":
      return "Shortest";
  }
};

const startedAtOrNull = (row: CallRecordRow): number | null => (
  typeof row.startedAt === "number" ? row.startedAt : null
);

const durationOrNull = (row: CallRecordRow): number | null => (
  typeof row.durationMs === "number" ? row.durationMs : null
);

/** Nulls sort after known values for both asc and desc time/duration modes. */
const compareNullableNumber = (
  a: number | null,
  b: number | null,
  direction: "asc" | "desc",
): number => {
  if (a === null && b === null) {
    return 0;
  }
  if (a === null) {
    return 1;
  }
  if (b === null) {
    return -1;
  }
  return direction === "asc" ? a - b : b - a;
};

export const compareCallRecordRows = (
  a: CallRecordRow,
  b: CallRecordRow,
  mode: CallRecordsListSort,
): number => {
  switch (mode) {
    case "newest":
      return compareNullableNumber(startedAtOrNull(a), startedAtOrNull(b), "desc");
    case "oldest":
      return compareNullableNumber(startedAtOrNull(a), startedAtOrNull(b), "asc");
    case "longest":
      return compareNullableNumber(durationOrNull(a), durationOrNull(b), "desc");
    case "shortest":
      return compareNullableNumber(durationOrNull(a), durationOrNull(b), "asc");
  }
};

export const sortCallRecordRows = (
  rows: ReadonlyArray<CallRecordRow>,
  mode: CallRecordsListSort,
): ReadonlyArray<CallRecordRow> => (
  [...rows].sort((a, b) => compareCallRecordRows(a, b, mode))
);
