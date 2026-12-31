/**
 * K70 / #2133 — L-BATCH: SessionStorePorts + AuthStore residual · full SHELL_AUTH_STORAGE_COMMANDS.
 * Soft L3 invent not claimed · Continuity invent not claimed · dual_login invent not claimed ·
 * Tor Verified not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K70 SessionStorePorts + Auth shell residual", () => {
  it("pins design · L-BATCH · SessionStore · Auth residual · full shell auth catalog", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k70-session-store-ports-auth-shell-residual-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K70");
    expect(design).toContain("SessionStorePorts");
    expect(design).toContain("SHELL_AUTH_STORAGE_COMMANDS");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/dual_login\s*\*\*Pass\*\*/);

    const sessionPorts = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/auth/session-store-ports.ts"),
      "utf8",
    );
    expect(sessionPorts).toContain("getStatus");
    expect(sessionPorts).toContain("init");
    expect(sessionPorts).toContain("clear");
    expect(sessionPorts).toContain("forceRestore");
    expect(sessionPorts).toContain("bindLease");

    const nativeSession = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/auth/native-session-store-ports.ts"),
      "utf8",
    );
    expect(nativeSession).toContain("get_session_status");
    expect(nativeSession).toContain("init_native_session");
    expect(nativeSession).toContain("clear_native_session");
    expect(nativeSession).toContain("desktop_force_session_restore");
    expect(nativeSession).toContain("desktop_bind_session_lease");
    expect(nativeSession).not.toContain("@/app/features");

    const authPorts = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/auth/auth-store-ports.ts"),
      "utf8",
    );
    expect(authPorts).toContain("unlockWithKeyMaterial");
    expect(authPorts).toContain("restoreKeychain");

    const nativeAuth = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/auth/native-auth-store-ports.ts"),
      "utf8",
    );
    expect(nativeAuth).toContain("desktop_storage_at_rest_unlock");
    expect(nativeAuth).toContain("desktop_storage_at_rest_restore_keychain");
    expect(nativeAuth).toContain("auth_boot_snapshot");
    expect(nativeAuth).toContain("desktop_storage_at_rest_unlock_passphrase");
    expect(nativeAuth).toContain("desktop_storage_at_rest_lock");
    expect(nativeAuth).not.toContain("@/app/features");

    const freeze = readFileSync(
      join(REPO_ROOT, "packages/libobscur/src/ipc/mod.rs"),
      "utf8",
    );
    expect(freeze).toContain("SHELL_AUTH_STORAGE_COMMANDS");
    expect(freeze).toContain("get_session_status");
    expect(freeze).toContain("desktop_storage_at_rest_restore_keychain");
  });
});
