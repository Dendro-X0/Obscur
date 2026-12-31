/**
 * MP3k — createMatrixPorts auto-publishes keys after token login.
 */
import { webcrypto } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createMatrixPorts } from "./matrix-ports";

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

describe("MP3k MatrixPorts session keys publish", () => {
  it("loginAccessToken publishes keys and exposes last result", async () => {
    let uploadedDevice: Record<string, unknown> | null = null;
    const fetchImpl: typeof fetch = async (input, init) => {
      const url = String(input);
      if (url.includes("/account/whoami")) {
        return new Response(JSON.stringify({ user_id: USER, device_id: DEVICE }), { status: 200 });
      }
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

    const ports = createMatrixPorts({ profileId: "mp3k-ports", fetchImpl });
    const session = await ports.loginAccessToken({
      homeserverUrl: "https://example.org",
      accessToken: "tok",
    });
    expect(session.userId).toBe(USER);
    expect(session.deviceId).toBe(DEVICE);
    const keys = ports.getLastKeysPublishResult();
    expect(keys?.ok).toBe(true);
    expect(keys?.detail).toMatch(/≠ Olm Pass/);
  });
});
