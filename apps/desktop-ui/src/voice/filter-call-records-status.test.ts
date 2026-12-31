import { describe, expect, it } from "vitest";
import type { CallRecordRow } from "./call-records-ports";
import {
  filterCallRecordRowsByStatus,
  nextCallRecordsStatusFilter,
} from "./filter-call-records-status";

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
    initiatedBy: "self",
    status: "failed",
    startedAt: 4,
    endedAt: 5,
    durationMs: 1,
  },
];

describe("filterCallRecordRowsByStatus", () => {
  it("returns all for all", () => {
    expect(filterCallRecordRowsByStatus(rows, "all")).toEqual(rows);
  });

  it("filters completed and missed", () => {
    expect(filterCallRecordRowsByStatus(rows, "completed").map((row) => row.callId))
      .toEqual(["a"]);
    expect(filterCallRecordRowsByStatus(rows, "missed").map((row) => row.callId))
      .toEqual(["b"]);
  });

  it("treats non completed/missed as other", () => {
    expect(filterCallRecordRowsByStatus(rows, "other").map((row) => row.callId))
      .toEqual(["c"]);
  });

  it("cycles status filters", () => {
    expect(nextCallRecordsStatusFilter("all")).toBe("completed");
    expect(nextCallRecordsStatusFilter("other")).toBe("all");
  });
});
