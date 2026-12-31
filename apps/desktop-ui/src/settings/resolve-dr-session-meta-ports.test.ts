import { describe, expect, it } from "vitest";
import { createLabDrSessionMetaPorts } from "./lab-dr-session-meta-ports";
import { resolveDesktopUiDrSessionMetaPorts } from "./resolve-dr-session-meta-ports";
import type { DrSessionMetaPorts } from "./dr-session-meta-ports";

const createStubNative = (): DrSessionMetaPorts => ({
  listMeta: async () => [
    {
      conversationId: "c1",
      peerPubkey: "peer1",
      updatedAt: 1,
      blobLen: 4,
    },
  ],
});

describe("resolveDesktopUiDrSessionMetaPorts (R29)", () => {
  const lab = createLabDrSessionMetaPorts();
  const native = createStubNative();

  it("uses lab when forceLabStubs", () => {
    const resolved = resolveDesktopUiDrSessionMetaPorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });

  it("uses native when host present and stubs off", () => {
    const resolved = resolveDesktopUiDrSessionMetaPorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when host absent", () => {
    const resolved = resolveDesktopUiDrSessionMetaPorts({
      isNativeRuntime: false,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });
});
