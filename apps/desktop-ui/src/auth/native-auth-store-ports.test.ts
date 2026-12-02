/**
 * K67/K70 — native AuthStorePorts (shell cmds · residual storage).
 */
import { describe, expect, it, vi } from "vitest";
import {
  AUTH_BOOT_SNAPSHOT_CMD,
  AUTH_STORAGE_LOCK_CMD,
  AUTH_STORAGE_RESTORE_KEYCHAIN_CMD,
  AUTH_STORAGE_UNLOCK_KEY_CMD,
  AUTH_STORAGE_UNLOCK_PASSPHRASE_CMD,
  createNativeAuthStorePorts,
} from "./native-auth-store-ports";

describe("createNativeAuthStorePorts (K67/K70)", () => {
  it("getBootSnapshot maps wire + unlock/lock invoke shell cmds", async () => {
    const invoke = vi.fn(async (cmd: string, args?: Record<string, unknown>) => {
      if (cmd === AUTH_BOOT_SNAPSHOT_CMD) {
        expect(args).toEqual({
          expectedPubkeyHex: "pk",
          restoreEligible: true,
        });
        return {
          profile_id: "lab",
          phase: "locked",
          stored_public_key_hex: "pk",
          session_public_key_hex: null,
          keychain_present: true,
          restore_eligible: true,
          at_unix_ms: 99,
        };
      }
      if (cmd === AUTH_STORAGE_UNLOCK_PASSPHRASE_CMD) {
        expect(args).toEqual({ profileId: "lab", passphrase: "correct-horse" });
        return "write-key-b64";
      }
      if (cmd === AUTH_STORAGE_LOCK_CMD) {
        expect(args).toEqual({ profileId: "lab" });
        return undefined;
      }
      throw new Error(`unexpected ${cmd}`);
    });

    const ports = createNativeAuthStorePorts({
      profileId: "lab",
      invoke: invoke as never,
    });

    await expect(ports.getBootSnapshot({
      expectedPubkeyHex: "pk",
      restoreEligible: true,
    })).resolves.toEqual({
      profileId: "lab",
      phase: "locked",
      storedPublicKeyHex: "pk",
      sessionPublicKeyHex: null,
      keychainPresent: true,
      restoreEligible: true,
      atUnixMs: 99,
    });

    await expect(ports.unlockWithPassphrase("correct-horse")).resolves.toBe("write-key-b64");
    await ports.lock();
    expect(invoke).toHaveBeenCalledTimes(3);
  });

  it("K70 unlockWithKeyMaterial · restoreKeychain", async () => {
    const invoke = vi.fn(async (cmd: string, args?: Record<string, unknown>) => {
      if (cmd === AUTH_STORAGE_UNLOCK_KEY_CMD) {
        expect(args).toEqual({ profileId: "lab", keyMaterialB64: "a2V5" });
        return undefined;
      }
      if (cmd === AUTH_STORAGE_RESTORE_KEYCHAIN_CMD) {
        expect(args).toEqual({ profileId: "lab" });
        return " restored-key ";
      }
      throw new Error(`unexpected ${cmd}`);
    });

    const ports = createNativeAuthStorePorts({
      profileId: "lab",
      invoke: invoke as never,
    });
    await ports.unlockWithKeyMaterial("a2V5");
    await expect(ports.restoreKeychain()).resolves.toBe("restored-key");
    expect(invoke).toHaveBeenCalledTimes(2);
  });

  it("refuses empty passphrase / key material", async () => {
    const ports = createNativeAuthStorePorts({
      profileId: "lab",
      invoke: vi.fn(),
    });
    await expect(ports.unlockWithPassphrase("   ")).rejects.toThrow(/passphrase_required/);
    await expect(ports.unlockWithKeyMaterial("   ")).rejects.toThrow(/key_material_required/);
  });
});
