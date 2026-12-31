/**
 * K60 — DmTombstones adapter over DmStore.
 */
import { describe, expect, it, vi } from "vitest";
import { createDmTombstonesPortsFromDmStore } from "./dm-tombstones-from-dm-store";

describe("createDmTombstonesPortsFromDmStore (K60)", () => {
  it("maps list onto DmStore.listTombstones", async () => {
    const listTombstones = vi.fn(async () => [{
      eventId: "e1",
      profileId: "p1",
      deletedAt: 9,
      deletedBy: "local",
    }]);
    const ports = createDmTombstonesPortsFromDmStore({ listTombstones });
    await expect(ports.list()).resolves.toEqual([
      { eventId: "e1", deletedAt: 9, deletedBy: "local" },
    ]);
  });
});
