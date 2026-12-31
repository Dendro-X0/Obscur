/**
 * R111 — local call records list text filter.
 * ≠ Soft L3 invent · ≠ conference invent · ≠ FTS invent.
 */

import type { CallRecordRow } from "./call-records-ports";
import {
  filterCallRecordRowsByDuration,
  type CallRecordsDurationFilter,
} from "./filter-call-records-duration";
import {
  filterCallRecordRowsByInitiatedBy,
  type CallRecordsInitiatedByFilter,
} from "./filter-call-records-initiated-by";
import {
  filterCallRecordRowsByStatus,
  type CallRecordsStatusFilter,
} from "./filter-call-records-status";
import {
  sortCallRecordRows,
  type CallRecordsListSort,
} from "./sort-call-records";

export const filterCallRecordRows = (
  rows: ReadonlyArray<CallRecordRow>,
  query: string,
): ReadonlyArray<CallRecordRow> => {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return rows;
  }
  return rows.filter((row) => {
    const haystack = [
      row.callId,
      row.peerPubkey,
      row.initiatedBy,
      row.status,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
};

/** R111+R113+R114+R122+R126 — status → duration → initiatedBy → text → sort. */
export const presentCallRecordRows = (
  rows: ReadonlyArray<CallRecordRow>,
  params: Readonly<{
    query: string;
    status: CallRecordsStatusFilter;
    duration?: CallRecordsDurationFilter;
    initiatedBy?: CallRecordsInitiatedByFilter;
    sort: CallRecordsListSort;
  }>,
): ReadonlyArray<CallRecordRow> => {
  const byStatus = filterCallRecordRowsByStatus(rows, params.status);
  const byDuration = filterCallRecordRowsByDuration(
    byStatus,
    params.duration ?? "all",
  );
  const byInitiated = filterCallRecordRowsByInitiatedBy(
    byDuration,
    params.initiatedBy ?? "all",
  );
  const byText = filterCallRecordRows(byInitiated, params.query);
  return sortCallRecordRows(byText, params.sort);
};
