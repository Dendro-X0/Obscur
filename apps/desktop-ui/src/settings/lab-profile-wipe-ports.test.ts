import { describe, expect, it } from "vitest";
import { createLabProfileWipePorts } from "./lab-profile-wipe-ports";

describe("createLabProfileWipePorts (R26)", () => {
  it("returns no-op wipe report", async () => {
    const ports = createLabProfileWipePorts("lab-p");
    await expect(ports.wipeLocalData()).resolves.toEqual({
      profileId: "lab-p",
      rowsDeleted: 0,
      profileRowDeleted: false,
    });
  });
});
