import { describe, expect, it } from "vitest";
import type { CallRecordRow } from "./call-records-ports";
import {
  filterCallRecordRowsByDuration,
  nextCallRecordsDurationFilter,
} from "./filter-call-records-duration";

const rows: ReadonlyArray<CallRecordRow> = [
  {
    callId: "a",
    peerPubkey: "p1",
    initiatedBy: "self",
    status: "completed",
    startedAt: 1,
    endedAt: 2,
    durationMs: 100,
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
];

describe("filterCallRecordRowsByDuration", () => {
  it("filters timed and untimed", () => {
    expect(filterCallRecordRowsByDuration(rows, "timed").map((row) => row.callId))
      .toEqual(["a"]);
    expect(filterCallRecordRowsByDuration(rows, "untimed").map((row) => row.callId))
      .toEqual(["b"]);
  });

  it("cycles duration filters", () => {
    expect(nextCallRecordsDurationFilter("all")).toBe("timed");
    expect(nextCallRecordsDurationFilter("untimed")).toBe("all");
  });
});
