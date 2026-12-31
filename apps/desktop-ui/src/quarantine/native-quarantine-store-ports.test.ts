/**
 * K66 — native QuarantineStorePorts.
 */
import { describe, expect, it } from "vitest";
import { createMemoryAppDataFs } from "./appdata-fs";
import { createNativeQuarantineStorePorts } from "./native-quarantine-store-ports";
import type { QuarantineItem } from "./ports";

describe("createNativeQuarantineStorePorts (K66)", () => {
  it("list/write index and content round-trip", async () => {
    const fs = createMemoryAppDataFs();
    const store = createNativeQuarantineStorePorts({ profileId: "alice", fs });
    expect(store.isSupported()).toBe(true);

    const item: QuarantineItem = {
      id: "abc",
      profileId: "alice",
      fileName: "a.bin",
      mimeType: "application/octet-stream",
      byteLength: 2,
      contentAvailabilityState: "quarantined",
      quarantineRelativePath: "profiles/alice/quarantine/abc",
      allowPreview: false,
      allowSystemOpen: false,
      attachedAtUnixMs: 1,
    };

    await expect(store.writeContent(item.quarantineRelativePath, new Uint8Array([1, 2])))
      .resolves.toBe(true);
    await expect(store.writeItems([item])).resolves.toBe(true);
    await expect(store.listItems()).resolves.toEqual([item]);
    await expect(store.readContent(item.quarantineRelativePath))
      .resolves.toEqual(new Uint8Array([1, 2]));
    await expect(store.removeContent(item.quarantineRelativePath)).resolves.toBe(true);
    await expect(store.writeItems([])).resolves.toBe(true);
    await expect(store.listItems()).resolves.toEqual([]);
  });
});
