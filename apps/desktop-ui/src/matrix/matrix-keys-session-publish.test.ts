/**
 * MP3k L1 — publishMatrixSessionDeviceKeys mock CS.
 */
import { webcrypto } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { publishMatrixSessionDeviceKeys } from "./matrix-keys-session-publish";
import type { MatrixSession } from "./matrix-session";

const memory = new Map<string, string>();
const USER = "@alice:example.org";
const DEVICE = "DEVICEA";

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

describe("MP3k publishMatrixSessionDeviceKeys", () => {
  it("uploads device keys and queries self · olm not claimed", async () => {
    let uploadedDevice: Record<string, unknown> | null = null;
    const fetchImpl: typeof fetch = async (input, init) => {
      const url = String(input);
      if (url.includes("/keys/upload")) {
        const body = JSON.parse(String(init?.body ?? "{}")) as {
          device_keys?: Record<string, unknown>;
        };
        uploadedDevice = body.device_keys ?? null;
        return new Response(JSON.stringify({ one_time_key_counts: {} }), { status: 200 });
      }
      if (url.includes("/keys/query")) {
        return new Response(JSON.stringify({
          device_keys: uploadedDevice
            ? { [USER]: { [DEVICE]: uploadedDevice } }
            : {},
          failures: {},
        }), { status: 200 });
      }
      return new Response(JSON.stringify({ errcode: "M_UNKNOWN", error: url }), { status: 404 });
    };

    const session: MatrixSession = {
      homeserverUrl: "https://example.org",
      userId: USER,
      accessToken: "tok",
      deviceId: DEVICE,
    };
    const result = await publishMatrixSessionDeviceKeys({
      session,
      profileId: "mp3k-test",
      fetchImpl,
    });
    expect(result.ok).toBe(true);
    expect(result.uploadOk).toBe(true);
    expect(result.queryOk).toBe(true);
    expect(result.selfDeviceFound).toBe(true);
    expect(result.curve25519Present).toBe(true);
    expect(result.detail).toMatch(/≠ Olm Pass/);
  });
});
