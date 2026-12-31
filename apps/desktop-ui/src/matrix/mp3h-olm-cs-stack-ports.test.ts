/**
 * MP3h L1 — full offline stack: upload → claim → sendToDevice → accept → Megolm.
 * Live HS PARKED · ≠ Olm Pass.
 */
import { webcrypto } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createVodozemacMatrixCryptoPorts, pickClaimedCurve25519Otk } from "./crypto";
import {
  extractOlmPrekeyBodyFromToDeviceContent,
  matrixClaimKeys,
  matrixSendToDevice,
  matrixSyncToDevice,
  matrixUploadKeys,
  type MatrixClientSession,
} from "./matrix-cs-client";

const memory = new Map<string, string>();
const ROOM = "!mp3h:example.org";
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

describe("MP3h Olm CS stack (mock)", () => {
  it("upload → claim → sendToDevice → accept → decrypt", async () => {
    const store: {
      oneTimeKeys: Record<string, Record<string, unknown>>;
    } = { oneTimeKeys: {} };
    const inbox: Array<{ type: string; content: Record<string, unknown>; sender: string }> = [];

    const fetchImpl: typeof fetch = async (input, init) => {
      const url = String(input);
      if (url.includes("/keys/upload")) {
        const body = JSON.parse(String(init?.body ?? "{}")) as {
          one_time_keys?: Record<string, Record<string, unknown>>;
        };
        store.oneTimeKeys = { ...store.oneTimeKeys, ...(body.one_time_keys ?? {}) };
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
            [USER_B]: { DEVICEB: { [firstId]: entry } },
          },
        }), { status: 200 });
      }
      if (url.includes("/sendToDevice/")) {
        const payload = JSON.parse(String(init?.body ?? "{}")) as {
          messages?: Record<string, Record<string, Record<string, unknown>>>;
        };
        const content = payload.messages?.[USER_B]?.DEVICEB;
        if (content) {
          inbox.push({ type: "m.room.encrypted", content, sender: USER_A });
        }
        return new Response("{}", { status: 200 });
      }
      if (url.includes("/sync")) {
        const events = inbox.splice(0, inbox.length);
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
    const sessionB: MatrixClientSession = {
      homeserverUrl: "https://example.org",
      userId: USER_B,
      accessToken: "tok-b",
      deviceId: "DEVICEB",
    };

    const alice = createVodozemacMatrixCryptoPorts({
      profileId: "mp3h-a",
      deviceId: "DEVICEA",
      encryptedRoomIds: [ROOM],
    });
    const bob = createVodozemacMatrixCryptoPorts({
      profileId: "mp3h-b",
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
      oneTimeKeys: { [USER_B]: { DEVICEB: "signed_curve25519" } },
      fetchImpl,
    });
    const claimed = pickClaimedCurve25519Otk(claimedBody.oneTimeKeys, USER_B, "DEVICEB");
    expect(claimed).toBeTruthy();
    const bobCurve = await bob.exportIdentityCurve25519();
    const aliceCurve = await alice.exportIdentityCurve25519();
    expect(bobCurve && aliceCurve).toBeTruthy();

    const shared = await alice.shareRoomKeyViaOlm({
      roomId: ROOM,
      theirCurve25519: bobCurve!,
      theirOneTimeKey: claimed!.key,
    });
    expect(shared.kind).toBe("olm_prekey");
    if (shared.kind !== "olm_prekey") {
      return;
    }

    await matrixSendToDevice(sessionA, {
      eventType: "m.room.encrypted",
      messages: {
        [USER_B]: {
          DEVICEB: {
            algorithm: "m.olm.v1.curve25519-aes-sha2",
            sender_key: aliceCurve!,
            ciphertext: {
              [bobCurve!]: { type: 0, body: shared.body },
            },
          },
        },
      },
      fetchImpl,
    });

    const events = await matrixSyncToDevice(sessionB, { fetchImpl });
    const olmBody = extractOlmPrekeyBodyFromToDeviceContent(events[0]!.content, bobCurve!);
    expect(olmBody).toBeTruthy();
    expect(await bob.acceptRoomKeyViaOlm({ roomId: ROOM, olmPrekeyBody: olmBody! })).toEqual({
      kind: "ok",
    });

    const outbound = await alice.encryptOutbound({ roomId: ROOM, body: "hello-mp3h-stack" });
    expect(outbound.kind).toBe("wire");
    if (outbound.kind !== "wire") {
      return;
    }
    const decrypted = await bob.decryptEvent({
      roomId: ROOM,
      eventId: "$mp3h1",
      body: outbound.ciphertext,
    });
    expect(decrypted).toEqual({ kind: "plaintext", body: "hello-mp3h-stack" });
  });
});
