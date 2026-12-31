/**
 * K93 / #2751 — Profile command thin-wrap Landed.
 * Tor Verified not claimed · registry-in-kernel not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K93_ARCHIVE_NAME_KERNEL_OWNED,
  K93_CLEAR_WEBVIEW_ID_SAFE_KERNEL,
  K93_FROM_K92_NEXT,
  K93_IPC_NOTE_K93,
  K93_IPC_NOTE_MARKER,
  K93_NEXT_RESIDUAL_CUT_ID,
  K93_OPEN_WINDOW_CAP_KERNEL_OWNED,
  K93_PROFILE_COMMAND_THIN_WRAP_TIP,
  K93_PROFILES_MOD_PATH,
  K93_REGISTRY_IO_STAYS_SHELL,
} from "./k93-profile-command-thin-wrap";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K93 profile command thin-wrap", () => {
  it("pins design · kernel gates · shell IO · NEXT K94 · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k93-profile-command-thin-wrap-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K93");
    expect(design).toContain("assert_can_open_profile_window");
    expect(design).toContain("validate_profile_archive_file_name");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/registry-in-kernel\s*\*\*Pass\*\*/);

    const profilesMod = join(REPO_ROOT, K93_PROFILES_MOD_PATH);
    expect(existsSync(profilesMod)).toBe(true);
    const mod = readFileSync(profilesMod, "utf8");
    expect(mod).toContain("fn assert_can_open_profile_window");
    expect(mod).toContain("fn validate_profile_archive_file_name");
    expect(mod).toContain("TooManyProfileWindows");

    const shellProfiles = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/profiles.rs"),
      "utf8",
    );
    expect(shellProfiles).toContain("assert_can_open_profile_window");
    expect(shellProfiles).toContain("assert_profile_id_safe");

    const shellCommands = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/commands/profile.rs"),
      "utf8",
    );
    expect(shellCommands).toContain("validate_profile_archive_file_name");
    expect(shellCommands).toContain("assert_profile_id_safe");

    const ipc = readFileSync(join(REPO_ROOT, "packages/libobscur/src/ipc/mod.rs"), "utf8");
    expect(ipc).toContain(K93_IPC_NOTE_MARKER);
    expect(ipc).toContain(K93_IPC_NOTE_K93);

    expect(K93_PROFILE_COMMAND_THIN_WRAP_TIP).toBe(true);
    expect(K93_OPEN_WINDOW_CAP_KERNEL_OWNED).toBe(true);
    expect(K93_ARCHIVE_NAME_KERNEL_OWNED).toBe(true);
    expect(K93_CLEAR_WEBVIEW_ID_SAFE_KERNEL).toBe(true);
    expect(K93_REGISTRY_IO_STAYS_SHELL).toBe(true);
    expect(K93_FROM_K92_NEXT).toBe("K93");
    expect(K93_NEXT_RESIDUAL_CUT_ID).toBe("K94");
  });
});
