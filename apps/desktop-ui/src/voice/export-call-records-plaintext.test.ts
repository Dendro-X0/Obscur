import { describe, expect, it } from "vitest";
import type { CallRecordRow } from "./call-records-ports";
import { formatCallRecordsPlaintext } from "./export-call-records-plaintext";

const rows: ReadonlyArray<CallRecordRow> = [
  {
    callId: "call-a",
    peerPubkey: "npubalice",
    initiatedBy: "self",
    status: "completed",
    startedAt: 1,
    endedAt: 2,
    durationMs: 1000,
  },
];

describe("formatCallRecordsPlaintext", () => {
  it("returns empty for no rows", () => {
    expect(formatCallRecordsPlaintext([])).toBe("");
  });

  it("formats one line per row", () => {
    expect(formatCallRecordsPlaintext(rows)).toBe(
      "call-a · npubalice · completed · 0:01",
    );
  });
});
