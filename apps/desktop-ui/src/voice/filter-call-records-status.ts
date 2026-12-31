/**
 * R114 — local call records status filter.
 * ≠ Soft L3 invent · ≠ conference invent · ≠ FTS invent.
 */

import type { CallRecordRow } from "./call-records-ports";

export type CallRecordsStatusFilter =
  | "all"
  | "completed"
  | "missed"
  | "other";

export const CALL_RECORDS_STATUS_FILTERS: ReadonlyArray<CallRecordsStatusFilter> = [
  "all",
  "completed",
  "missed",
  "other",
];

export const nextCallRecordsStatusFilter = (
  current: CallRecordsStatusFilter,
): CallRecordsStatusFilter => {
  const index = CALL_RECORDS_STATUS_FILTERS.indexOf(current);
  return CALL_RECORDS_STATUS_FILTERS[(index + 1) % CALL_RECORDS_STATUS_FILTERS.length]!;
};

export const callRecordsStatusFilterLabel = (
  mode: CallRecordsStatusFilter,
): string => {
  switch (mode) {
    case "all":
      return "All statuses";
    case "completed":
      return "Completed";
    case "missed":
      return "Missed";
    case "other":
      return "Other";
  }
};

const normalizeStatus = (status: string): string => status.trim().toLowerCase();

export const filterCallRecordRowsByStatus = (
  rows: ReadonlyArray<CallRecordRow>,
  mode: CallRecordsStatusFilter,
): ReadonlyArray<CallRecordRow> => {
  if (mode === "all") {
    return rows;
  }
  return rows.filter((row) => {
    const status = normalizeStatus(row.status);
    if (mode === "completed") {
      return status === "completed";
    }
    if (mode === "missed") {
      return status === "missed";
    }
    return status !== "completed" && status !== "missed";
  });
};
