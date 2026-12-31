/**
 * K68 — native ProfilesListPorts via ProfilesStore.
 */
import { describe, expect, it, vi } from "vitest";
import { createNativeProfilesListPorts } from "./native-profiles-list-ports";

describe("createNativeProfilesListPorts (K68)", () => {
  it("maps store rows to RemasterProfileRow", async () => {
    const listProfiles = vi.fn(async () => [
      { profileId: "a", label: "Alpha", createdAtUnixMs: 9 },
      { profileId: "b", label: "Beta" },
    ]);
    const ports = createNativeProfilesListPorts({
      profilesStore: { listProfiles },
    });
    await expect(ports.listProfiles()).resolves.toEqual([
      { profileId: "a", label: "Alpha" },
      { profileId: "b", label: "Beta" },
    ]);
    expect(listProfiles).toHaveBeenCalledOnce();
  });
});
