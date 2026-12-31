import { describe, expect, it } from "vitest";
import { createLabOutboxDuePorts } from "./lab-outbox-due-ports";

describe("createLabOutboxDuePorts (R28/R30)", () => {
  it("returns empty due list and no-op bump/remove", async () => {
    const ports = createLabOutboxDuePorts();
    await expect(ports.listDue()).resolves.toEqual([]);
    await expect(ports.bumpRetry({
      messageEventId: "m1",
      nextAttemptAt: 1,
    })).resolves.toBeUndefined();
    await expect(ports.remove("m1")).resolves.toBeUndefined();
  });
});
