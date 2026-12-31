import { describe, expect, it } from "vitest";
import { createLabTrustPorts } from "./lab-trust-ports";
import { resolveDesktopUiTrustPorts } from "./resolve-trust-ports";

describe("resolveDesktopUiTrustPorts (PT1)", () => {
  it("prefers native when runtime is native and stubs not forced", () => {
    const lab = createLabTrustPorts();
    const native = createLabTrustPorts();
    const resolved = resolveDesktopUiTrustPorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when stubs forced", () => {
    const lab = createLabTrustPorts();
    const native = createLabTrustPorts();
    const resolved = resolveDesktopUiTrustPorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });
});
