import { describe, expect, it } from "vitest";
import { createLabQuarantinePorts } from "./lab-quarantine-ports";
import { createMemoryAppDataFs } from "./appdata-fs";
import { createNativeQuarantinePorts } from "./native-quarantine-ports";
import { resolveDesktopUiQuarantinePorts } from "./resolve-quarantine-ports";

describe("resolveDesktopUiQuarantinePorts", () => {
  const lab = createLabQuarantinePorts({ profileId: "lab" });
  const native = createNativeQuarantinePorts({
    profileId: "native",
    fs: createMemoryAppDataFs(),
  });

  it("uses lab when forceLabStubs", () => {
    const resolved = resolveDesktopUiQuarantinePorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });

  it("uses native when host present and stubs off", () => {
    const resolved = resolveDesktopUiQuarantinePorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when host absent", () => {
    const resolved = resolveDesktopUiQuarantinePorts({
      isNativeRuntime: false,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });
});
