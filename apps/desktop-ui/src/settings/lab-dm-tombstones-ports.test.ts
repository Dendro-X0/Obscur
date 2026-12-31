import { describe, expect, it } from "vitest";
import { createLabDmTombstonesPorts } from "./lab-dm-tombstones-ports";

describe("createLabDmTombstonesPorts (R27)", () => {
  it("returns empty tombstones", async () => {
    const ports = createLabDmTombstonesPorts();
    await expect(ports.list()).resolves.toEqual([]);
  });
});
