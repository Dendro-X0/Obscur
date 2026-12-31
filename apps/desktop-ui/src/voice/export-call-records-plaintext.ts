/**
 * R120 / R128 — local call records plaintext export.
 * ≠ Soft L3 invent · ≠ conference invent · ≠ cloud export invent.
 */

import type { CallRecordRow } from "./call-records-ports";
import { formatCallDurationMs } from "./format-call-duration";

export const formatCallRecordsPlaintext = (
  rows: ReadonlyArray<CallRecordRow>,
): string => {
  if (rows.length === 0) {
    return "";
  }
  return rows.map((row) => {
    return [
      row.callId.trim() || "—",
      row.peerPubkey.trim() || "—",
      row.status.trim() || "unknown",
      formatCallDurationMs(row.durationMs),
    ].join(" · ");
  }).join("\n");
};
