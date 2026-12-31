import { describe, expect, it } from "vitest";
import { createLabProfileWipePorts } from "./lab-profile-wipe-ports";
import { resolveDesktopUiProfileWipePorts } from "./resolve-profile-wipe-ports";
import type { ProfileWipePorts } from "./profile-wipe-ports";

const createStubNative = (): ProfileWipePorts => ({
  wipeLocalData: async () => ({
    profileId: "native",
    rowsDeleted: 3,
    profileRowDeleted: false,
  }),
});

describe("resolveDesktopUiProfileWipePorts (R26)", () => {
  const lab = createLabProfileWipePorts();
  const native = createStubNative();

  it("uses lab when forceLabStubs", () => {
    const resolved = resolveDesktopUiProfileWipePorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });

  it("uses native when host present and stubs off", () => {
    const resolved = resolveDesktopUiProfileWipePorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when host absent", () => {
    const resolved = resolveDesktopUiProfileWipePorts({
      isNativeRuntime: false,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });
});
