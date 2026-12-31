import { describe, expect, it } from "vitest";
import { createLabCallRecordsPorts } from "./lab-call-records-ports";
import { resolveDesktopUiCallRecordsPorts } from "./resolve-call-records-ports";
import type { CallRecordsPorts } from "./call-records-ports";

const createStubNative = (): CallRecordsPorts => ({
  listRecords: async () => [
    {
      callId: "c1",
      peerPubkey: "peer",
      initiatedBy: "self",
      status: "ended",
      startedAt: 1,
      endedAt: 2,
      durationMs: 100,
    },
  ],
});

describe("resolveDesktopUiCallRecordsPorts (R24)", () => {
  const lab = createLabCallRecordsPorts();
  const native = createStubNative();

  it("uses lab when forceLabStubs", () => {
    const resolved = resolveDesktopUiCallRecordsPorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });

  it("uses native when host present and stubs off", () => {
    const resolved = resolveDesktopUiCallRecordsPorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when host absent", () => {
    const resolved = resolveDesktopUiCallRecordsPorts({
      isNativeRuntime: false,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });
});
