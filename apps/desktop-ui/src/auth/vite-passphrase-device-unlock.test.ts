import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Passphrase } from "@dweb/crypto/passphrase";
import type { PublicKeyHex } from "@dweb/crypto/public-key-hex";
import { createDelegatingDeviceUnlockPort } from "@obscur/auth-engine";
import {
  createVitePassphraseDeviceUnlockHandlers,
  maybeInvokeNativeStorageLock,
  NATIVE_STORAGE_LOCK_CMD,
  type ViteIdentityRecord,
} from "./vite-passphrase-device-unlock";

const hex = "ab".repeat(32) as PublicKeyHex;

vi.mock("@dweb/crypto/decrypt-private-key-hex", () => ({
  decryptPrivateKeyHex: vi.fn(async ({ passphrase }: { passphrase: string }) => {
    if (passphrase !== "correct-horse") {
      throw new Error("decrypt failed");
    }
    return "cd".repeat(32);
  }),
}));

vi.mock("@dweb/crypto/derive-public-key-hex", () => ({
  derivePublicKeyHex: vi.fn(() => hex),
}));

describe("Cut 4.4 / K2d vite passphrase device unlock", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("unlocks when passphrase matches stored identity", async () => {
    const record: ViteIdentityRecord = {
      encryptedPrivateKey: "encrypted",
      publicKeyHex: hex,
    };
    const port = createDelegatingDeviceUnlockPort(
      createVitePassphraseDeviceUnlockHandlers({
        readIdentityRecord: () => record,
        invokeNativeStorageUnlock: null,
      }),
    );
    const ok = await port.unlockWithPassphrase({
      profileId: "lab",
      passphrase: "correct-horse" as Passphrase,
      expectedPublicKeyHex: hex,
      context: "unlock",
    });
    expect(ok.status).toBe("ok");
    expect(ok.value?.publicKeyHex).toBe(hex);

    const bad = await port.unlockWithPassphrase({
      profileId: "lab",
      passphrase: "wrong" as Passphrase,
      expectedPublicKeyHex: hex,
      context: "unlock",
    });
    expect(bad.status).toBe("failed");
    expect(bad.reasonCode).toBe("invalid_passphrase");
  });

  it("fails closed when identity material missing", async () => {
    const port = createDelegatingDeviceUnlockPort(
      createVitePassphraseDeviceUnlockHandlers({
        readIdentityRecord: () => null,
        invokeNativeStorageUnlock: null,
      }),
    );
    const result = await port.unlockWithPassphrase({
      profileId: "lab",
      passphrase: "x" as Passphrase,
      expectedPublicKeyHex: hex,
      context: "unlock",
    });
    expect(result.status).toBe("failed");
    expect(result.reasonCode).toBe("invalid_input");
  });

  it("K2d invokes native storage unlock after identity ok", async () => {
    const record: ViteIdentityRecord = {
      encryptedPrivateKey: "encrypted",
      publicKeyHex: hex,
    };
    const invokeNativeStorageUnlock = vi.fn(async () => "write-key-b64");
    const port = createDelegatingDeviceUnlockPort(
      createVitePassphraseDeviceUnlockHandlers({
        readIdentityRecord: () => record,
        invokeNativeStorageUnlock,
      }),
    );
    const ok = await port.unlockWithPassphrase({
      profileId: "lab",
      passphrase: "correct-horse" as Passphrase,
      expectedPublicKeyHex: hex,
      context: "unlock",
    });
    expect(ok.status).toBe("ok");
    expect(invokeNativeStorageUnlock).toHaveBeenCalledWith("lab", "correct-horse");
  });

  it("K2d surfaces UNLOCK_RATE_LIMITED from native storage unlock", async () => {
    const record: ViteIdentityRecord = {
      encryptedPrivateKey: "encrypted",
      publicKeyHex: hex,
    };
    const port = createDelegatingDeviceUnlockPort(
      createVitePassphraseDeviceUnlockHandlers({
        readIdentityRecord: () => record,
        invokeNativeStorageUnlock: async () => {
          throw new Error("UNLOCK_RATE_LIMITED:2000");
        },
      }),
    );
    const result = await port.unlockWithPassphrase({
      profileId: "lab",
      passphrase: "correct-horse" as Passphrase,
      expectedPublicKeyHex: hex,
      context: "unlock",
    });
    expect(result.status).toBe("failed");
    expect(result.message).toContain("UNLOCK_RATE_LIMITED:2000");
  });

  it("K2e invokes native storage lock when injected", async () => {
    const invokeNativeStorageLock = vi.fn(async () => undefined);
    const result = await maybeInvokeNativeStorageLock({
      profileId: "lab",
      invokeNativeStorageLock,
    });
    expect(result).toEqual({ ok: true });
    expect(invokeNativeStorageLock).toHaveBeenCalledWith("lab");
    expect(NATIVE_STORAGE_LOCK_CMD).toBe("desktop_storage_at_rest_lock");
  });

  it("K2e skips native lock when invoke forced null (lab)", async () => {
    const result = await maybeInvokeNativeStorageLock({
      profileId: "lab",
      invokeNativeStorageLock: null,
    });
    expect(result).toEqual({ ok: true });
  });

  it("K2e returns ok:false on native lock failure without throwing", async () => {
    const result = await maybeInvokeNativeStorageLock({
      profileId: "lab",
      invokeNativeStorageLock: async () => {
        throw new Error("Cannot lock: PDK unavailable");
      },
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.message).toContain("PDK unavailable");
    }
  });
});
