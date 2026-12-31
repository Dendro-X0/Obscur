import { describe, expect, it } from "vitest";
import { createLabOutboxDuePorts } from "./lab-outbox-due-ports";
import { resolveDesktopUiOutboxDuePorts } from "./resolve-outbox-due-ports";
import type { OutboxDuePorts } from "./outbox-due-ports";

const createStubNative = (): OutboxDuePorts => ({
  listDue: async () => [
    {
      messageEventId: "m1",
      conversationId: "dm:a:b",
      nextAttemptAt: 1,
      attemptCount: 0,
      lastError: null,
    },
  ],
  bumpRetry: async () => undefined,
  remove: async () => undefined,
});

describe("resolveDesktopUiOutboxDuePorts (R28/R30)", () => {
  const lab = createLabOutboxDuePorts();
  const native = createStubNative();

  it("uses lab when forceLabStubs", () => {
    const resolved = resolveDesktopUiOutboxDuePorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });

  it("uses native when host present and stubs off", () => {
    const resolved = resolveDesktopUiOutboxDuePorts({
      isNativeRuntime: true,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when host absent", () => {
    const resolved = resolveDesktopUiOutboxDuePorts({
      isNativeRuntime: false,
      forceLabStubs: false,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("lab");
    expect(resolved.ports).toBe(lab);
  });
});
