import { describe, expect, it } from "vitest";
import { createLabDmTombstonesPorts } from "./lab-dm-tombstones-ports";
import { resolveDesktopUiDmTombstonesPorts } from "./resolve-dm-tombstones-ports";
import type { DmTombstonesPorts } from "./dm-tombstones-ports";

const createStubNative = (): DmTombstonesPorts => ({
  list: async () => [{ eventId: "e1", deletedAt: 1, deletedBy: "self" }],
});

describe("resolveDesktopUiDmTombstonesPorts (R27)", () => {
  const lab = createLabDmTombstonesPorts();
  const native = createStubNative();

  it("uses lab when forceLabStubs", () => {
    const resolved = resolveDesktopUiDmTombstonesPorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });

  it("uses native when host present and stubs off", () => {
    const resolved = resolveDesktopUiDmTombstonesPorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when host absent", () => {
    const resolved = resolveDesktopUiDmTombstonesPorts({
      isNativeRuntime: false,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });
});
