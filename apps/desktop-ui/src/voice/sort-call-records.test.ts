import { describe, expect, it } from "vitest";
import type { CallRecordRow } from "./call-records-ports";
import {
  nextCallRecordsListSort,
  sortCallRecordRows,
} from "./sort-call-records";

const rows: ReadonlyArray<CallRecordRow> = [
  {
    callId: "a",
    peerPubkey: "p1",
    initiatedBy: "self",
    status: "completed",
    startedAt: 100,
    endedAt: 200,
    durationMs: 50,
  },
  {
    callId: "b",
    peerPubkey: "p2",
    initiatedBy: "peer",
    status: "missed",
    startedAt: 300,
    endedAt: null,
    durationMs: 200,
  },
];

describe("sortCallRecordRows", () => {
  it("sorts newest first by startedAt", () => {
    expect(sortCallRecordRows(rows, "newest").map((row) => row.callId)).toEqual([
      "b",
      "a",
    ]);
  });

  it("sorts longest first by durationMs", () => {
    expect(sortCallRecordRows(rows, "longest").map((row) => row.callId)).toEqual([
      "b",
      "a",
    ]);
  });

  it("cycles sort modes", () => {
    expect(nextCallRecordsListSort("newest")).toBe("oldest");
    expect(nextCallRecordsListSort("shortest")).toBe("newest");
  });
});
