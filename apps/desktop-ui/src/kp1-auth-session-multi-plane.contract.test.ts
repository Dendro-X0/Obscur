/**
 * KP1 / PHASE-KERNEL-PLANE — auth-session multi-plane Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · residual-zero not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  KP1_ACTIVE_LEASE_POLICY_PATH,
  KP1_ACTIVE_SESSION_LEASE_POLICY_KERNEL_OWNED,
  KP1_AUTH_SESSION_MULTI_PLANE_TIP,
  KP1_AUTH_SESSION_PLANE_CATALOG,
  KP1_FS_AND_OS_KEYCHAIN_STAY_SHELL,
  KP1_IPC_NOTE_MARKER,
  KP1_KEYCHAIN_ENVELOPE_KERNEL_OWNED,
  KP1_KEYCHAIN_ENVELOPE_PATH,
  KP1_NEXT_CUT_ID,
} from "./kp1-auth-session-multi-plane";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("KP1 auth-session multi-plane", () => {
  it("pins design · three planes · shell hosts · NEXT KP2 · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/kp1-auth-session-multi-plane-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("KP1");
    expect(design).toContain("active_session_lease_policy");
    expect(design).toContain("keychain_envelope");
    expect(design).toContain("KERNEL_AUTH_SESSION_PLANE_NOTE");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/residual-zero\s*\*\*Pass\*\*/);

    const leasePolicy = join(REPO_ROOT, KP1_ACTIVE_LEASE_POLICY_PATH);
    expect(existsSync(leasePolicy)).toBe(true);
    const leaseMod = readFileSync(leasePolicy, "utf8");
    expect(leaseMod).toContain("ACTIVE_SESSION_LEASE_TTL_MS");
    expect(leaseMod).toContain("fn is_active_session_lease_fresh");
    expect(leaseMod).toContain("fn normalize_public_key_hex");
    expect(leaseMod).toContain("fn should_persist_active_session_lease_touch");

    const envelope = join(REPO_ROOT, KP1_KEYCHAIN_ENVELOPE_PATH);
    expect(existsSync(envelope)).toBe(true);
    const envMod = readFileSync(envelope, "utf8");
    expect(envMod).toContain("wrap_session_secret_for_keychain");
    expect(envMod).toContain("unwrap_session_secret_from_keychain");
    expect(envMod).toContain("KEYCHAIN_ENVELOPE_PREFIX");

    const shellLease = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/active_session_leases.rs"),
      "utf8",
    );
    expect(shellLease).toContain("libobscur::auth");
    expect(shellLease).toContain("is_active_session_lease_fresh");
    expect(shellLease).not.toContain("const ACTIVE_SESSION_LEASE_TTL_MS: u64 = 60_000");

    const shellEnvelope = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/keychain_session_envelope.rs"),
      "utf8",
    );
    expect(shellEnvelope).toContain("libobscur::auth");
    expect(shellEnvelope).toContain("wrap_session_secret_for_keychain");
    expect(shellEnvelope).not.toContain("fn derive_wrap_key");

    const ipc = readFileSync(join(REPO_ROOT, "packages/libobscur/src/ipc/mod.rs"), "utf8");
    expect(ipc).toContain(KP1_IPC_NOTE_MARKER);
    expect(ipc).toContain("KP1");
    expect(ipc).toContain("ActiveSessionLeasePolicy");
    expect(ipc).toContain("KeychainEnvelope");

    expect(KP1_AUTH_SESSION_MULTI_PLANE_TIP).toBe(true);
    expect(KP1_ACTIVE_SESSION_LEASE_POLICY_KERNEL_OWNED).toBe(true);
    expect(KP1_KEYCHAIN_ENVELOPE_KERNEL_OWNED).toBe(true);
    expect(KP1_AUTH_SESSION_PLANE_CATALOG).toBe(true);
    expect(KP1_FS_AND_OS_KEYCHAIN_STAY_SHELL).toBe(true);
    expect(KP1_NEXT_CUT_ID).toBe("KP2");
  });
});
