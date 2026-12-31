import { describe, expect, it } from "vitest";
import type { CallRecordRow } from "./call-records-ports";
import {
  filterCallRecordRowsByInitiatedBy,
  nextCallRecordsInitiatedByFilter,
} from "./filter-call-records-initiated-by";

const rows: ReadonlyArray<CallRecordRow> = [
  {
    callId: "a",
    peerPubkey: "p1",
    initiatedBy: "self",
    status: "completed",
    startedAt: 1,
    endedAt: 2,
    durationMs: 10,
  },
  {
    callId: "b",
    peerPubkey: "p2",
    initiatedBy: "peer",
    status: "missed",
    startedAt: 3,
    endedAt: null,
    durationMs: null,
  },
  {
    callId: "c",
    peerPubkey: "p3",
    initiatedBy: "unknown",
    status: "failed",
    startedAt: 4,
    endedAt: 5,
    durationMs: 1,
  },
];

describe("filterCallRecordRowsByInitiatedBy", () => {
  it("filters self peer other", () => {
    expect(filterCallRecordRowsByInitiatedBy(rows, "self").map((row) => row.callId))
      .toEqual(["a"]);
    expect(filterCallRecordRowsByInitiatedBy(rows, "peer").map((row) => row.callId))
      .toEqual(["b"]);
    expect(filterCallRecordRowsByInitiatedBy(rows, "other").map((row) => row.callId))
      .toEqual(["c"]);
  });

  it("cycles initiated filters", () => {
    expect(nextCallRecordsInitiatedByFilter("all")).toBe("self");
    expect(nextCallRecordsInitiatedByFilter("other")).toBe("all");
  });
});
