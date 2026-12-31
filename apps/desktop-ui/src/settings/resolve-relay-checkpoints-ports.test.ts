import { describe, expect, it } from "vitest";
import { createLabRelayCheckpointsPorts } from "./lab-relay-checkpoints-ports";
import type { RelayCheckpointsPorts } from "./relay-checkpoints-ports";
import { resolveDesktopUiRelayCheckpointsPorts } from "./resolve-relay-checkpoints-ports";

const createStubNative = (): RelayCheckpointsPorts => ({
  listCheckpoints: async () => [
    { relayUrl: "wss://kernel.example", lastEventAt: 42 },
  ],
});

describe("resolveDesktopUiRelayCheckpointsPorts (R22)", () => {
  const lab = createLabRelayCheckpointsPorts();
  const native = createStubNative();

  it("uses lab when forceLabStubs", () => {
    const resolved = resolveDesktopUiRelayCheckpointsPorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });

  it("uses native when host present and stubs off", () => {
    const resolved = resolveDesktopUiRelayCheckpointsPorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when host absent", () => {
    const resolved = resolveDesktopUiRelayCheckpointsPorts({
      isNativeRuntime: false,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });
});
