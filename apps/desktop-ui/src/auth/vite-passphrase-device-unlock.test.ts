import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Passphrase } from "@dweb/crypto/passphrase";
import type { PublicKeyHex } from "@dweb/crypto/public-key-hex";
import { createDelegatingDeviceUnlockPort } from "@obscur/auth-engine";
import {
  createVitePassphraseDeviceUnlockHandlers,
  isPassphraseIdentityMaterial,
  isPasswordlessNativeOnlyIdentity,
  maybeInvokeNativeStorageLock,
  NATIVE_STORAGE_LOCK_CMD,
  PASSWORDLESS_NATIVE_ONLY_SENTINEL,
  type ViteIdentityRecord,
} from "./vite-passphrase-device-unlock";

const hex = "ab".repeat(32) as PublicKeyHex;

const durableRead = vi.fn(async () => ({
  record: null as ViteIdentityRecord | null,
  durableHit: false,
  path: "profiles/lab/identity.record.json",
}));

vi.mock("./durable-identity-appdata", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./durable-identity-appdata")>();
  return {
    ...actual,
    mirrorViteIdentityRecordDurable: vi.fn(async () => ({ durable: true, path: "x" })),
    readViteIdentityRecordDurable: (...args: unknown[]) => durableRead(...args),
  };
});

vi.mock("@dweb/crypto/decrypt-private-key-hex", () => ({
  decryptPrivateKeyHex: vi.fn(async ({
    payload,
    passphrase,
  }: { payload: string; passphrase: string }) => {
    if (payload === PASSWORDLESS_NATIVE_ONLY_SENTINEL) {
      throw new SyntaxError("Unexpected token '_', \"__obscur_n\"... is not valid JSON");
    }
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
    durableRead.mockResolvedValue({
      record: null,
      durableHit: false,
      path: "profiles/lab/identity.record.json",
    });
  });

  it("classifies passwordless sentinel vs passphrase envelope", () => {
    expect(isPasswordlessNativeOnlyIdentity({
      encryptedPrivateKey: PASSWORDLESS_NATIVE_ONLY_SENTINEL,
    })).toBe(true);
    expect(isPassphraseIdentityMaterial({
      encryptedPrivateKey: PASSWORDLESS_NATIVE_ONLY_SENTINEL,
    })).toBe(false);
    expect(isPassphraseIdentityMaterial({
      encryptedPrivateKey: "{\"v\":2,\"saltB64\":\"x\"}",
    })).toBe(true);
  });

  it("prefers durable Argon2 over localStorage passwordless sentinel", async () => {
    const durable: ViteIdentityRecord = {
      encryptedPrivateKey: "{\"v\":2,\"alg\":\"Argon2id/AES-256-GCM\",\"saltB64\":\"x\",\"ivB64\":\"y\",\"ciphertextB64\":\"z\"}",
      publicKeyHex: hex,
    };
    durableRead.mockResolvedValue({
      record: durable,
      durableHit: true,
      path: "profiles/profile-2/identity.record.json",
    });
    const port = createDelegatingDeviceUnlockPort(
      createVitePassphraseDeviceUnlockHandlers({
        readIdentityRecord: () => ({
          encryptedPrivateKey: PASSWORDLESS_NATIVE_ONLY_SENTINEL,
          publicKeyHex: hex,
        }),
        invokeNativeStorageUnlock: null,
      }),
    );
    const ok = await port.unlockWithPassphrase({
      profileId: "profile-2",
      passphrase: "correct-horse" as Passphrase,
      expectedPublicKeyHex: hex,
      context: "unlock",
    });
    expect(ok.status).toBe("ok");
    expect(durableRead).toHaveBeenCalled();
  });

  it("surfaces Continuity message instead of raw JSON parse for sentinel-only", async () => {
    const port = createDelegatingDeviceUnlockPort(
      createVitePassphraseDeviceUnlockHandlers({
        readIdentityRecord: () => ({
          encryptedPrivateKey: PASSWORDLESS_NATIVE_ONLY_SENTINEL,
          publicKeyHex: hex,
        }),
        invokeNativeStorageUnlock: null,
      }),
    );
    const result = await port.unlockWithPassphrase({
      profileId: "profile-2",
      passphrase: "obscur-lab-b" as Passphrase,
      expectedPublicKeyHex: hex,
      context: "unlock",
    });
    expect(result.status).toBe("failed");
    expect(result.message ?? "").not.toMatch(/Unexpected token/);
    expect(result.message ?? "").toMatch(/Continuity|passphrase unlock material/i);
  });

  it("unlocks when passphrase matches stored identity", async () => {
    const record: ViteIdentityRecord = {
      encryptedPrivateKey: "{\"v\":2}",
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
      encryptedPrivateKey: "{\"v\":2}",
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
      encryptedPrivateKey: "{\"v\":2}",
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
