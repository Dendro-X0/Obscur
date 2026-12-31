/**
 * MP3i L1 — Bob upload → Alice keys/query discovers device → claim → Olm → Megolm.
 */
import { webcrypto } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createVodozemacMatrixCryptoPorts } from "./crypto";
import { pickClaimedCurve25519Otk } from "./crypto/matrix-keys-upload";
import { pickFirstQueriedDevice } from "./crypto/matrix-keys-query";
import {
  matrixClaimKeys,
  matrixQueryKeys,
  matrixSendToDevice,
  matrixSyncToDevice,
  matrixUploadKeys,
  type MatrixClientSession,
} from "./matrix-cs-client";

const memory = new Map<string, string>();
const ROOM = "!mp3i:example.org";
const USER_A = "@alice:example.org";
const USER_B = "@bob:example.org";
const DEVICE_B = "DEVICEB";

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

describe("MP3i keys/query mock CS", () => {
  it("query discovers Bob deviceId without hardcoding · then claim+Olm+Megolm", async () => {
    const store: {
      deviceKeys: Record<string, unknown> | null;
      oneTimeKeys: Record<string, Record<string, unknown>>;
      toDevice: Array<Record<string, unknown>>;
    } = { deviceKeys: null, oneTimeKeys: {}, toDevice: [] };

    const fetchImpl: typeof fetch = async (input, init) => {
      const url = String(input);
      if (url.includes("/keys/upload")) {
        const body = JSON.parse(String(init?.body ?? "{}")) as {
          device_keys?: Record<string, unknown>;
          one_time_keys?: Record<string, Record<string, unknown>>;
        };
        store.deviceKeys = body.device_keys ?? null;
        store.oneTimeKeys = { ...store.oneTimeKeys, ...(body.one_time_keys ?? {}) };
        return new Response(JSON.stringify({
          one_time_key_counts: { signed_curve25519: Object.keys(store.oneTimeKeys).length },
        }), { status: 200 });
      }
      if (url.includes("/keys/query")) {
        const deviceId =
          typeof store.deviceKeys?.device_id === "string"
            ? store.deviceKeys.device_id
            : DEVICE_B;
        return new Response(JSON.stringify({
          device_keys: store.deviceKeys
            ? { [USER_B]: { [deviceId]: store.deviceKeys } }
            : {},
          failures: {},
        }), { status: 200 });
      }
      if (url.includes("/keys/claim")) {
        const req = JSON.parse(String(init?.body ?? "{}")) as {
          one_time_keys?: Record<string, Record<string, string>>;
        };
        const claimedDevice = Object.keys(req.one_time_keys?.[USER_B] ?? {})[0];
        const firstId = Object.keys(store.oneTimeKeys)[0];
        if (!firstId || !claimedDevice) {
          return new Response(JSON.stringify({ one_time_keys: {} }), { status: 200 });
        }
        const entry = store.oneTimeKeys[firstId]!;
        delete store.oneTimeKeys[firstId];
        return new Response(JSON.stringify({
          one_time_keys: {
            [USER_B]: {
              [claimedDevice]: { [firstId]: entry },
            },
          },
        }), { status: 200 });
      }
      if (url.includes("/sendToDevice/")) {
        const body = JSON.parse(String(init?.body ?? "{}")) as {
          messages?: Record<string, Record<string, Record<string, unknown>>>;
        };
        const content = body.messages?.[USER_B]?.[DEVICE_B];
        if (content) {
          store.toDevice.push({
            sender: USER_A,
            type: "m.room.encrypted",
            content,
          });
        }
        return new Response("{}", { status: 200 });
      }
      if (url.includes("/sync")) {
        const events = store.toDevice.splice(0, store.toDevice.length);
        return new Response(JSON.stringify({ to_device: { events } }), { status: 200 });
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
      profileId: "mp3i-a",
      deviceId: "DEVICEA",
      encryptedRoomIds: [ROOM],
    });
    const bob = createVodozemacMatrixCryptoPorts({
      profileId: "mp3i-b",
      deviceId: DEVICE_B,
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

    const queried = await matrixQueryKeys(sessionA, {
      deviceKeys: { [USER_B]: [] },
      fetchImpl,
    });
    const peer = pickFirstQueriedDevice(queried.deviceKeys, USER_B);
    expect(peer).toBeTruthy();
    expect(peer!.deviceId).toBe(DEVICE_B);
    expect(peer!.curve25519.length).toBeGreaterThan(0);

    const claimed = await matrixClaimKeys(sessionA, {
      oneTimeKeys: {
        [USER_B]: { [peer!.deviceId]: "signed_curve25519" },
      },
      fetchImpl,
    });
    const otk = pickClaimedCurve25519Otk(claimed.oneTimeKeys, USER_B, peer!.deviceId);
    expect(otk).toBeTruthy();

    const share = await alice.shareRoomKeyViaOlm({
      roomId: ROOM,
      theirCurve25519: peer!.curve25519,
      theirOneTimeKey: otk!.key,
    });
    expect(share.kind).toBe("olm_prekey");
    if (share.kind !== "olm_prekey") {
      return;
    }

    await matrixSendToDevice(sessionA, {
      eventType: "m.room.encrypted",
      messages: {
        [USER_B]: {
          [peer!.deviceId]: {
            algorithm: "m.olm.v1.curve25519-aes-sha2",
            ciphertext: { [peer!.curve25519]: { type: 0, body: share.body } },
          },
        },
      },
      fetchImpl,
    });

    const events = await matrixSyncToDevice(sessionA, { fetchImpl });
    expect(events.length).toBe(1);
    const cipherMap = events[0]!.content.ciphertext as Record<string, { body?: string }>;
    const prekeyBody = Object.values(cipherMap)[0]?.body ?? "";
    const accept = await bob.acceptRoomKeyViaOlm({ roomId: ROOM, olmPrekeyBody: prekeyBody });
    expect(accept).toEqual({ kind: "ok" });

    const wire = await alice.encryptOutbound({ roomId: ROOM, body: "mp3i-query-ok" });
    expect(wire.kind).toBe("wire");
    if (wire.kind !== "wire") {
      return;
    }
    const plain = await bob.decryptEvent({ roomId: ROOM, eventId: "$e1", body: wire.ciphertext });
    expect(plain).toEqual({ kind: "plaintext", body: "mp3i-query-ok" });
  });
});
