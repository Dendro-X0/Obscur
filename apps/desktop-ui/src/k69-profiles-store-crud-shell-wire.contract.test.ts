/**
 * K69 / #2132 — L-BATCH: ProfilesStorePorts CRUD · full SHELL_PROFILE_COMMANDS.
 * multi-profile Pass not claimed · TitleBar switcher not claimed · Tor Verified not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K69 ProfilesStorePorts CRUD shell wire", () => {
  it("pins design · L-BATCH · full SHELL_PROFILE_COMMANDS on store", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k69-profiles-store-crud-shell-wire-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K69");
    expect(design).toContain("ProfilesStorePorts");
    expect(design).toContain("SHELL_PROFILE_COMMANDS");
    expect(design).not.toMatch(/multi-profile Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const store = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/profiles/profiles-store-ports.ts"),
      "utf8",
    );
    expect(store).toContain("createProfile");
    expect(store).toContain("renameProfile");
    expect(store).toContain("removeProfile");
    expect(store).toContain("openProfileWindow");
    expect(store).toContain("SHELL_PROFILE_COMMANDS");

    const native = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/profiles/native-profiles-store-ports.ts"),
      "utf8",
    );
    expect(native).toContain("desktop_create_profile");
    expect(native).toContain("desktop_rename_profile");
    expect(native).toContain("desktop_remove_profile");
    expect(native).toContain("desktop_open_profile_window");
    expect(native).toContain("desktop_list_profiles");
    expect(native).toContain("desktop_get_profile_isolation_snapshot");
    expect(native).toContain("desktop_bind_window_profile");
    expect(native).not.toContain("@/app/features");
    expect(native).not.toContain("TitleBarProfileSwitcher");

    const freeze = readFileSync(
      join(REPO_ROOT, "packages/libobscur/src/ipc/mod.rs"),
      "utf8",
    );
    expect(freeze).toContain("SHELL_PROFILE_COMMANDS");
    expect(freeze).toContain("desktop_create_profile");
    expect(freeze).toContain("desktop_open_profile_window");
  });
});
