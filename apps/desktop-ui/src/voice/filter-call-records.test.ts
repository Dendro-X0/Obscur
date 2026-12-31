import { describe, expect, it } from "vitest";
import type { CallRecordRow } from "./call-records-ports";
import { filterCallRecordRows } from "./filter-call-records";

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
  {
    callId: "call-b",
    peerPubkey: "npubbob",
    initiatedBy: "peer",
    status: "missed",
    startedAt: 3,
    endedAt: null,
    durationMs: null,
  },
];

describe("filterCallRecordRows", () => {
  it("returns all rows for blank query", () => {
    expect(filterCallRecordRows(rows, "  ")).toEqual(rows);
  });

  it("matches peer pubkey case-insensitively", () => {
    expect(filterCallRecordRows(rows, "BOB")).toEqual([rows[1]]);
  });

  it("matches status", () => {
    expect(filterCallRecordRows(rows, "completed")).toEqual([rows[0]]);
  });
});
