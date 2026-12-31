/**
 * R126 — local call records initiatedBy filter.
 * ≠ Soft L3 invent · ≠ conference invent · ≠ FTS invent.
 */

import type { CallRecordRow } from "./call-records-ports";

export type CallRecordsInitiatedByFilter =
  | "all"
  | "self"
  | "peer"
  | "other";

export const CALL_RECORDS_INITIATED_BY_FILTERS: ReadonlyArray<CallRecordsInitiatedByFilter> = [
  "all",
  "self",
  "peer",
  "other",
];

export const nextCallRecordsInitiatedByFilter = (
  current: CallRecordsInitiatedByFilter,
): CallRecordsInitiatedByFilter => {
  const index = CALL_RECORDS_INITIATED_BY_FILTERS.indexOf(current);
  return CALL_RECORDS_INITIATED_BY_FILTERS[
    (index + 1) % CALL_RECORDS_INITIATED_BY_FILTERS.length
  ]!;
};

export const callRecordsInitiatedByFilterLabel = (
  mode: CallRecordsInitiatedByFilter,
): string => {
  switch (mode) {
    case "all":
      return "All initiators";
    case "self":
      return "Initiated by self";
    case "peer":
      return "Initiated by peer";
    case "other":
      return "Other initiator";
  }
};

const normalize = (value: string): string => value.trim().toLowerCase();

export const filterCallRecordRowsByInitiatedBy = (
  rows: ReadonlyArray<CallRecordRow>,
  mode: CallRecordsInitiatedByFilter,
): ReadonlyArray<CallRecordRow> => {
  if (mode === "all") {
    return rows;
  }
  return rows.filter((row) => {
    const initiated = normalize(row.initiatedBy);
    if (mode === "self") {
      return initiated === "self";
    }
    if (mode === "peer") {
      return initiated === "peer";
    }
    return initiated !== "self" && initiated !== "peer";
  });
};
