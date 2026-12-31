import { describe, expect, it } from "vitest";
import {
  hasDensifyInventSoftL3Laundry,
  isDensifyInventSoftL3Segment,
  splitDensifyInventSoftL3Status,
} from "./stranger-product-status";

describe("DIS1 stranger-product-status", () => {
  it("keeps clean product lines untouched", () => {
    expect(splitDensifyInventSoftL3Status("Pinned locally")).toEqual({
      product: "Pinned locally",
      lab: null,
    });
    expect(hasDensifyInventSoftL3Laundry("Pinned locally")).toBe(false);
  });

  it("strips Soft L3 invent · Continuity · Pass · ≠ laundry", () => {
    const split = splitDensifyInventSoftL3Status(
      "Reaction toggled locally · Soft L3 invent not claimed · ≠ reaction sync Pass · ≠ Continuity invent",
    );
    expect(split.product).toBe("Reaction toggled locally");
    expect(split.lab).toContain("Soft L3 invent not claimed");
    expect(isDensifyInventSoftL3Segment("Soft L3 invent not claimed")).toBe(true);
    expect(isDensifyInventSoftL3Segment("≠ Continuity invent")).toBe(true);
  });

  it("humanizes pending honesty laundry", () => {
    const split = splitDensifyInventSoftL3Status(
      "Staged on this device · media upload Pass not claimed · Soft L3 invent not claimed",
    );
    expect(split.product).toBe("Staged on this device");
    expect(split.lab).not.toBeNull();
  });
});
