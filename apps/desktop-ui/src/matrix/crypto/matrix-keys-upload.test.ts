/**
 * MP3g L1 — canonical JSON + signed upload payload + claim pick.
 * ≠ live HS · ≠ Olm Pass.
 */
import { webcrypto } from "node:crypto";
import { createRequire } from "node:module";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { matrixCanonicalJson } from "./matrix-canonical-json";
import {
  buildMatrixKeysUploadPayload,
  pickClaimedCurve25519Otk,
} from "./matrix-keys-upload";
import { createVodozemacMatrixCryptoPorts } from "./vodozemac-matrix-crypto-ports";

const memory = new Map<string, string>();
const requireFromUi = createRequire(import.meta.url);

beforeAll(async () => {
  const mod = requireFromUi("@kinsh/vodozemac-wasm");
  if (typeof mod.default === "function") {
    await mod.default();
  } else if (typeof mod.init === "function") {
    await mod.init();
  }
});

beforeEach(() => {
  memory.clear();
  vi.stubGlobal("window", {
    crypto: webcrypto,
    localStorage: {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => {
        memory.set(key, value);
      },
      removeItem: (key: string) => {
        memory.delete(key);
      },
    },
  });
  if (!globalThis.crypto) {
    vi.stubGlobal("crypto", webcrypto);
  }
});

describe("MP3g matrix canonical JSON + keys upload", () => {
  it("canonical JSON sorts keys and strips signatures", () => {
    expect(matrixCanonicalJson({ b: 1, a: 2, signatures: { x: 1 } })).toBe(
      '{"a":2,"b":1}',
    );
  });

  it("buildKeysUploadPayload signs device + OTKs · claim pick extracts key", async () => {
    const ports = createVodozemacMatrixCryptoPorts({
      profileId: "mp3g-alice",
      deviceId: "DEVICEA",
    });
    await ports.ensureDeviceKeys();
    const payload = await ports.buildKeysUploadPayload({ userId: "@alice:example.org" });
    expect(payload).toBeTruthy();
    expect(payload!.device_keys.user_id).toBe("@alice:example.org");
    expect(payload!.device_keys.device_id).toBe("DEVICEA");
    const sigs = payload!.device_keys.signatures as Record<string, Record<string, string>>;
    expect(sigs["@alice:example.org"]["ed25519:DEVICEA"].length).toBeGreaterThan(20);
    const otkIds = Object.keys(payload!.one_time_keys);
    expect(otkIds.some((id) => id.startsWith("signed_curve25519:"))).toBe(true);

    await ports.markKeysPublished();

    const raw = requireFromUi("@kinsh/vodozemac-wasm");
    const account = new raw.Account();
    account.generateOneTimeKeys(2);
    const direct = buildMatrixKeysUploadPayload({
      account,
      userId: "@bob:example.org",
      deviceId: "DEVICEB",
    });
    expect(direct).toBeTruthy();

    const firstId = Object.keys(payload!.one_time_keys)[0]!;
    const firstEntry = payload!.one_time_keys[firstId]!;
    const claimed = pickClaimedCurve25519Otk(
      {
        "@alice:example.org": {
          DEVICEA: {
            [firstId]: firstEntry,
          },
        },
      },
      "@alice:example.org",
      "DEVICEA",
    );
    expect(claimed).toBeTruthy();
    expect(claimed!.key.length).toBeGreaterThan(10);
  });
});
