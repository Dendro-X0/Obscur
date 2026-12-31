/**
 * PD1 — lab ProfilesStorePorts residue + open-window honesty refuse.
 */
import { afterEach, describe, expect, it } from "vitest";
import {
  createLabProfilesStorePorts,
  resetLabProfilesStoreMemory,
} from "./lab-profiles-store-ports";

describe("createLabProfilesStorePorts (PD1)", () => {
  afterEach(() => {
    resetLabProfilesStoreMemory();
  });

  it("creates · renames · removes · refuses open window", async () => {
    const ports = createLabProfilesStorePorts({
      activeProfileId: "main",
      activeLabel: "Main",
    });

    const created = await ports.createProfile("Work");
    expect(created.profiles.some((p) => p.label === "Work")).toBe(true);

    const work = created.profiles.find((p) => p.label === "Work");
    expect(work).toBeTruthy();
    const renamed = await ports.renameProfile(work!.profileId, "Office");
    expect(renamed.profiles.some((p) => p.label === "Office")).toBe(true);

    await expect(ports.openProfileWindow(work!.profileId)).rejects.toThrow(
      /lab_open_window_unavailable/,
    );

    const removed = await ports.removeProfile(work!.profileId);
    expect(removed.profiles.some((p) => p.profileId === work!.profileId)).toBe(false);
  });

  it("refuses empty label / remove default slot", async () => {
    const ports = createLabProfilesStorePorts({ activeProfileId: "main" });
    await expect(ports.createProfile("  ")).rejects.toThrow(/label_required/);
    // AI1 — default registry slot is permanent · non-default windows may be removed.
    await expect(ports.removeProfile("default")).rejects.toThrow(/profile_remove_refused/);
  });
});
