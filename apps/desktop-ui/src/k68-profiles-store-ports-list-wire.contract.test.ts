/**
 * K68 / #2131 — L-BATCH: ProfilesStorePorts + ProfilesListPorts via store.
 * multi-profile Pass not claimed · TitleBar switcher not claimed · Tor Verified not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K68 ProfilesStorePorts + list face wire", () => {
  it("pins design · L-BATCH · ProfilesStore · face via store", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k68-profiles-store-ports-list-wire-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K68");
    expect(design).toContain("ProfilesStorePorts");
    expect(design).toContain("shell");
    expect(design).not.toMatch(/multi-profile Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const store = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/profiles/profiles-store-ports.ts"),
      "utf8",
    );
    expect(store).toContain("listProfiles");
    expect(store).toContain("getIsolationSnapshot");
    expect(store).toContain("bindWindowProfile");

    const nativeStore = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/profiles/native-profiles-store-ports.ts"),
      "utf8",
    );
    expect(nativeStore).toContain("desktop_list_profiles");
    expect(nativeStore).toContain("desktop_get_profile_isolation_snapshot");
    expect(nativeStore).toContain("desktop_bind_window_profile");
    expect(nativeStore).not.toContain("@/app/features");

    const nativeList = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/profiles/native-profiles-list-ports.ts"),
      "utf8",
    );
    expect(nativeList).toContain("createNativeProfilesStorePorts");
    expect(nativeList).not.toContain("desktop_list_profiles");
    expect(nativeList).not.toContain("@/app/features");

    const settings = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/settings/SettingsDoor.tsx"),
      "utf8",
    );
    expect(settings).toContain("resolveDesktopUiProfilesListPorts");
    expect(settings).toContain("createNativeProfilesListPorts");
    expect(settings).toContain("createLabProfilesListPorts");
    expect(settings).not.toContain("@/app/features");
    expect(settings).not.toContain("TitleBarProfileSwitcher");
  });
});
