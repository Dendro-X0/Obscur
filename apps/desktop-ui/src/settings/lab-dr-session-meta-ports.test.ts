import { describe, expect, it } from "vitest";
import { createLabDrSessionMetaPorts } from "./lab-dr-session-meta-ports";

describe("createLabDrSessionMetaPorts (R29)", () => {
  it("returns empty meta list", async () => {
    const ports = createLabDrSessionMetaPorts();
    await expect(ports.listMeta()).resolves.toEqual([]);
  });
});
