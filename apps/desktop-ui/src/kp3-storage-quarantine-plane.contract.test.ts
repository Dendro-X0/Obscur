/**
 * KP3 / PHASE-KERNEL-PLANE — storage/quarantine plane catalog Landed.
 * Tor Verified not claimed · Soft L3 invent not claimed · residual-zero not claimed.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  KP3_IPC_NOTE_MARKER,
  KP3_MEDIA_POLICY_KERNEL_OWNED,
  KP3_NEXT_CUT_ID,
  KP3_PATHS_KERNEL_OWNED,
  KP3_QUARANTINE_MOD_PATH,
  KP3_REMASTER_QUARANTINE_PIN_OK,
  KP3_STORAGE_AT_REST_KERNEL_OWNED,
  KP3_STORAGE_AT_REST_PATH,
  KP3_STORAGE_MUTEX_STAYS_SHELL,
  KP3_STORAGE_QUARANTINE_PLANE_TIP,
} from "./kp3-storage-quarantine-plane";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("KP3 storage/quarantine plane catalog", () => {
  it("pins design · three planes · remaster pin · catalog · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/kp3-storage-quarantine-plane-catalog-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("KP3");
    expect(design).toContain("KERNEL_STORAGE_QUARANTINE_PLANE_NOTE");
    expect(design).toContain("MediaPolicy");
    expect(design).toContain("StorageAtRest");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/residual-zero\s*\*\*Pass\*\*/);

    const quarantine = join(REPO_ROOT, KP3_QUARANTINE_MOD_PATH);
    expect(existsSync(quarantine)).toBe(true);
    const qMod = readFileSync(quarantine, "utf8");
    expect(qMod).toContain("plan_inbound_media_write");
    expect(qMod).toContain("evaluate_inbound_media_policy");
    expect(qMod).toContain("build_profile_quarantine_relative_path");

    const storage = join(REPO_ROOT, KP3_STORAGE_AT_REST_PATH);
    expect(existsSync(storage)).toBe(true);
    const sMod = readFileSync(storage, "utf8");
    expect(sMod).toMatch(/encrypt|decrypt|derive/i);

    const remasterPolicy = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/quarantine/inbound-media-policy.ts"),
      "utf8",
    );
    expect(remasterPolicy).toContain("libobscur::quarantine");
    expect(remasterPolicy).toContain("INBOUND_MEDIA_DEFAULT_MAX_BYTES");

    const shellState = readFileSync(
      join(REPO_ROOT, "apps/desktop/src-tauri/src/storage_at_rest_state.rs"),
      "utf8",
    );
    expect(shellState).toContain("Mutex");
    expect(shellState).toContain("StorageAtRestState");

    const ipc = readFileSync(join(REPO_ROOT, "packages/libobscur/src/ipc/mod.rs"), "utf8");
    expect(ipc).toContain(KP3_IPC_NOTE_MARKER);
    expect(ipc).toContain("KP3");
    expect(ipc).toContain("MediaPolicy");
    expect(ipc).toContain("StorageAtRest");

    expect(KP3_STORAGE_QUARANTINE_PLANE_TIP).toBe(true);
    expect(KP3_PATHS_KERNEL_OWNED).toBe(true);
    expect(KP3_MEDIA_POLICY_KERNEL_OWNED).toBe(true);
    expect(KP3_STORAGE_AT_REST_KERNEL_OWNED).toBe(true);
    expect(KP3_REMASTER_QUARANTINE_PIN_OK).toBe(true);
    expect(KP3_STORAGE_MUTEX_STAYS_SHELL).toBe(true);
    expect(KP3_NEXT_CUT_ID).toBe("NAMED-ASK");
  });
});
