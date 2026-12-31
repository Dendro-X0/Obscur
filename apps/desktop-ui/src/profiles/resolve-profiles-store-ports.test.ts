/**
 * PD1 — resolve native vs lab ProfilesStorePorts.
 */
import { describe, expect, it, vi } from "vitest";
import type { ProfilesStorePorts } from "./profiles-store-ports";
import { resolveDesktopUiProfilesStorePorts } from "./resolve-profiles-store-ports";

const stubPorts = (tag: string): ProfilesStorePorts => ({
  listProfiles: vi.fn(async () => [{ profileId: tag, label: tag }]),
  getIsolationSnapshot: vi.fn(async () => ({
    currentWindow: {
      windowLabel: "main",
      profileId: tag,
      profileLabel: tag,
      launchMode: "existing" as const,
    },
    profiles: [{ profileId: tag, label: tag }],
    windowBindings: [],
  })),
  bindWindowProfile: vi.fn(),
  createProfile: vi.fn(),
  renameProfile: vi.fn(),
  removeProfile: vi.fn(),
  openProfileWindow: vi.fn(),
});

describe("resolveDesktopUiProfilesStorePorts (PD1)", () => {
  it("uses native when host present and stubs off", () => {
    const lab = stubPorts("lab");
    const native = stubPorts("native");
    const resolved = resolveDesktopUiProfilesStorePorts({
      isNativeRuntime: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when host absent or forceLabStubs", () => {
    const lab = stubPorts("lab");
    const native = stubPorts("native");
    expect(resolveDesktopUiProfilesStorePorts({
      isNativeRuntime: false,
      labPorts: lab,
      nativePorts: native,
    }).source).toBe("lab");
    expect(resolveDesktopUiProfilesStorePorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    }).source).toBe("lab");
  });
});
