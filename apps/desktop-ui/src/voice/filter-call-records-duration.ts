/**
 * R122 — local call records duration filter.
 * ≠ Soft L3 invent · ≠ conference invent · ≠ FTS invent.
 */

import type { CallRecordRow } from "./call-records-ports";

export type CallRecordsDurationFilter =
  | "all"
  | "timed"
  | "untimed";

export const CALL_RECORDS_DURATION_FILTERS: ReadonlyArray<CallRecordsDurationFilter> = [
  "all",
  "timed",
  "untimed",
];

export const nextCallRecordsDurationFilter = (
  current: CallRecordsDurationFilter,
): CallRecordsDurationFilter => {
  const index = CALL_RECORDS_DURATION_FILTERS.indexOf(current);
  return CALL_RECORDS_DURATION_FILTERS[(index + 1) % CALL_RECORDS_DURATION_FILTERS.length]!;
};

export const callRecordsDurationFilterLabel = (
  mode: CallRecordsDurationFilter,
): string => {
  switch (mode) {
    case "all":
      return "All durations";
    case "timed":
      return "With duration";
    case "untimed":
      return "No duration";
  }
};

export const filterCallRecordRowsByDuration = (
  rows: ReadonlyArray<CallRecordRow>,
  mode: CallRecordsDurationFilter,
): ReadonlyArray<CallRecordRow> => {
  if (mode === "all") {
    return rows;
  }
  return rows.filter((row) => {
    const hasDuration = typeof row.durationMs === "number";
    return mode === "timed" ? hasDuration : !hasDuration;
  });
};
