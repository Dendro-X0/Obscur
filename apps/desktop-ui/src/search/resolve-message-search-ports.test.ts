import { describe, expect, it } from "vitest";
import { createLabMessageSearchPorts } from "./lab-message-search-ports";
import { resolveDesktopUiMessageSearchPorts } from "./resolve-message-search-ports";
import type { MessageSearchPorts } from "./message-search-ports";

const createStubNative = (): MessageSearchPorts => ({
  search: async () => [
    {
      source: "dm",
      eventId: "e1",
      scopeId: "dm:a:b",
      senderPubkey: "aaa",
      plaintext: "hi",
      createdAt: 1,
      rank: 0,
    },
  ],
});

describe("resolveDesktopUiMessageSearchPorts (R25)", () => {
  const lab = createLabMessageSearchPorts();
  const native = createStubNative();

  it("uses lab when forceLabStubs", () => {
    const resolved = resolveDesktopUiMessageSearchPorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });

  it("uses native when host present and stubs off", () => {
    const resolved = resolveDesktopUiMessageSearchPorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when host absent", () => {
    const resolved = resolveDesktopUiMessageSearchPorts({
      isNativeRuntime: false,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });
});
