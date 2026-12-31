import { describe, expect, it, vi } from "vitest";
import type { ProfilesListPorts } from "./ports";
import { resolveDesktopUiProfilesListPorts } from "./resolve-profiles-list-ports";

describe("resolveDesktopUiProfilesListPorts (K68)", () => {
  const lab: ProfilesListPorts = {
    listProfiles: vi.fn(async () => [{ profileId: "lab", label: "Lab" }]),
  };
  const native: ProfilesListPorts = {
    listProfiles: vi.fn(async () => [{ profileId: "native", label: "Native" }]),
  };

  it("prefers native when Tauri present", () => {
    const resolved = resolveDesktopUiProfilesListPorts({
      isNativeRuntime: true,
      labPorts: lab,
      nativePorts: native,
    });
    expect(resolved.source).toBe("native");
    expect(resolved.ports).toBe(native);
  });

  it("uses lab when stubs forced or host absent", () => {
    expect(resolveDesktopUiProfilesListPorts({
      isNativeRuntime: true,
      forceLabStubs: true,
      labPorts: lab,
      nativePorts: native,
    }).source).toBe("lab");
    expect(resolveDesktopUiProfilesListPorts({
      isNativeRuntime: false,
      labPorts: lab,
      nativePorts: native,
    }).ports).toBe(lab);
  });
});
