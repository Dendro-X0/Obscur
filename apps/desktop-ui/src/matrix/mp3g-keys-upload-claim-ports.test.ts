/**
 * MP3g L1 — mock CS upload → claim → Olm share (replaces harness-only OTK).
 */
import { webcrypto } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createVodozemacMatrixCryptoPorts } from "./crypto";
import { pickClaimedCurve25519Otk } from "./crypto/matrix-keys-upload";
import { matrixClaimKeys, matrixUploadKeys, type MatrixClientSession } from "./matrix-cs-client";

const memory = new Map<string, string>();
const ROOM = "!mp3g:example.org";
const USER_A = "@alice:example.org";
const USER_B = "@bob:example.org";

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

describe("MP3g keys upload/claim mock CS", () => {
  it("Bob upload → Alice claim → Olm share → Bob decrypt", async () => {
    const store: {
      deviceKeys: Record<string, unknown> | null;
      oneTimeKeys: Record<string, Record<string, unknown>>;
    } = { deviceKeys: null, oneTimeKeys: {} };

    const fetchImpl: typeof fetch = async (input, init) => {
      const url = String(input);
      if (url.includes("/keys/upload")) {
        const payload = JSON.parse(String(init?.body ?? "{}")) as {
          device_keys?: Record<string, unknown>;
          one_time_keys?: Record<string, Record<string, unknown>>;
        };
        store.deviceKeys = payload.device_keys ?? null;
        store.oneTimeKeys = { ...store.oneTimeKeys, ...(payload.one_time_keys ?? {}) };
        return new Response(JSON.stringify({
          one_time_key_counts: { signed_curve25519: Object.keys(store.oneTimeKeys).length },
        }), { status: 200 });
      }
      if (url.includes("/keys/claim")) {
        const firstId = Object.keys(store.oneTimeKeys)[0];
        if (!firstId) {
          return new Response(JSON.stringify({ one_time_keys: {} }), { status: 200 });
        }
        const entry = store.oneTimeKeys[firstId]!;
        delete store.oneTimeKeys[firstId];
        return new Response(JSON.stringify({
          one_time_keys: {
            [USER_B]: {
              DEVICEB: {
                [firstId]: entry,
              },
            },
          },
        }), { status: 200 });
      }
      return new Response(JSON.stringify({ errcode: "M_UNKNOWN", error: url }), { status: 404 });
    };

    const sessionA: MatrixClientSession = {
      homeserverUrl: "https://example.org",
      userId: USER_A,
      accessToken: "tok-a",
      deviceId: "DEVICEA",
    };

    const alice = createVodozemacMatrixCryptoPorts({
      profileId: "mp3g-a",
      deviceId: "DEVICEA",
      encryptedRoomIds: [ROOM],
    });
    const bob = createVodozemacMatrixCryptoPorts({
      profileId: "mp3g-b",
      deviceId: "DEVICEB",
      encryptedRoomIds: [ROOM],
    });
    await alice.ensureDeviceKeys();
    await bob.ensureDeviceKeys();

    const upload = await bob.buildKeysUploadPayload({ userId: USER_B });
    expect(upload).toBeTruthy();
    await matrixUploadKeys(sessionA, {
      deviceKeys: upload!.device_keys,
      oneTimeKeys: upload!.one_time_keys,
      fetchImpl,
    });
    await bob.markKeysPublished();

    const claimedBody = await matrixClaimKeys(sessionA, {
      oneTimeKeys: {
        [USER_B]: { DEVICEB: "signed_curve25519" },
      },
      fetchImpl,
    });
    const claimed = pickClaimedCurve25519Otk(claimedBody.oneTimeKeys, USER_B, "DEVICEB");
    expect(claimed).toBeTruthy();

    const bobCurve = await bob.exportIdentityCurve25519();
    expect(bobCurve).toBeTruthy();

    const shared = await alice.shareRoomKeyViaOlm({
      roomId: ROOM,
      theirCurve25519: bobCurve!,
      theirOneTimeKey: claimed!.key,
    });
    expect(shared.kind).toBe("olm_prekey");
    if (shared.kind !== "olm_prekey") {
      return;
    }

    const accepted = await bob.acceptRoomKeyViaOlm({
      roomId: ROOM,
      olmPrekeyBody: shared.body,
    });
    expect(accepted).toEqual({ kind: "ok" });

    const outbound = await alice.encryptOutbound({ roomId: ROOM, body: "hello-mp3g" });
    expect(outbound.kind).toBe("wire");
    if (outbound.kind !== "wire") {
      return;
    }
    const decrypted = await bob.decryptEvent({
      roomId: ROOM,
      eventId: "$mp3g1",
      body: outbound.ciphertext,
    });
    expect(decrypted).toEqual({ kind: "plaintext", body: "hello-mp3g" });
  });
});
