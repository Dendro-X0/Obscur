import { describe, expect, it } from "vitest";
import type { ConfiguredRelayUrlsPorts } from "./configured-relay-urls-ports";
import { createLabConfiguredRelayUrlsPorts } from "./lab-configured-relay-urls-ports";
import { resolveDesktopUiConfiguredRelayUrlsPorts } from "./resolve-configured-relay-urls-ports";

const createStubNative = (): ConfiguredRelayUrlsPorts => ({
  listConfigured: async () => ["wss://kernel.example"],
});

describe("resolveDesktopUiConfiguredRelayUrlsPorts (R21)", () => {
  const lab = createLabConfiguredRelayUrlsPorts();
  const native = createStubNative();

  it("uses lab when forceLabStubs", () => {
    const resolved = resolveDesktopUiConfiguredRelayUrlsPorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });

  it("uses native when host present and stubs off", () => {
    const resolved = resolveDesktopUiConfiguredRelayUrlsPorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when host absent", () => {
    const resolved = resolveDesktopUiConfiguredRelayUrlsPorts({
      isNativeRuntime: false,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });
});
