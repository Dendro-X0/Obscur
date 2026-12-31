import { describe, expect, it } from "vitest";
import { createLabCallRecordsPorts } from "./lab-call-records-ports";

describe("createLabCallRecordsPorts (R24)", () => {
  it("returns empty call records", async () => {
    const ports = createLabCallRecordsPorts();
    await expect(ports.listRecords()).resolves.toEqual([]);
  });
});
