/**
 * MP3f L1 — mock CS sendToDevice bus · Olm prekey → Bob Megolm decrypt.
 * ≠ live HS · ≠ Olm Pass.
 */
import { webcrypto } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createVodozemacMatrixCryptoPorts } from "./crypto";
import {
  extractOlmPrekeyBodyFromToDeviceContent,
  matrixSendToDevice,
  matrixSyncToDevice,
  type MatrixClientSession,
} from "./matrix-cs-client";

const memory = new Map<string, string>();
const ROOM = "!mp3f-lab:example.org";
const USER = "@alice:example.org";
const DEVICE_A = "DEVICEA";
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

describe("MP3f Olm CS to-device (mock fetch)", () => {
  it("Alice Olm → sendToDevice → Bob sync extract → accept → decrypt", async () => {
    const inbox: Array<{ type: string; content: Record<string, unknown>; sender: string }> = [];

    const fetchImpl: typeof fetch = async (input, init) => {
      const url = String(input);
      if (url.includes("/sendToDevice/")) {
        const payload = JSON.parse(String(init?.body ?? "{}")) as {
          messages?: Record<string, Record<string, Record<string, unknown>>>;
        };
        const content = payload.messages?.[USER]?.[DEVICE_B];
        if (content) {
          inbox.push({ type: "m.room.encrypted", content, sender: USER });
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
      userId: USER,
      accessToken: "tok-a",
      deviceId: DEVICE_A,
    };
    const sessionB: MatrixClientSession = {
      homeserverUrl: "https://example.org",
      userId: USER,
      accessToken: "tok-b",
      deviceId: DEVICE_B,
    };

    const alice = createVodozemacMatrixCryptoPorts({
      profileId: "mp3f-mock-a",
      deviceId: DEVICE_A,
      encryptedRoomIds: [ROOM],
    });
    const bob = createVodozemacMatrixCryptoPorts({
      profileId: "mp3f-mock-b",
      deviceId: DEVICE_B,
      encryptedRoomIds: [ROOM],
    });
    await alice.ensureDeviceKeys();
    await bob.ensureDeviceKeys();
    const bobBundle = await bob.exportDeviceKeyBundle();
    const aliceBundle = await alice.exportDeviceKeyBundle();
    expect(bobBundle).toBeTruthy();
    expect(aliceBundle).toBeTruthy();

    const shared = await alice.shareRoomKeyViaOlm({
      roomId: ROOM,
      theirCurve25519: bobBundle!.curve25519,
      theirOneTimeKey: bobBundle!.oneTimeKey,
    });
    expect(shared.kind).toBe("olm_prekey");
    if (shared.kind !== "olm_prekey") {
      return;
    }

    await matrixSendToDevice(sessionA, {
      eventType: "m.room.encrypted",
      messages: {
        [USER]: {
          [DEVICE_B]: {
            algorithm: "m.olm.v1.curve25519-aes-sha2",
            sender_key: aliceBundle!.curve25519,
            ciphertext: {
              [bobBundle!.curve25519]: { type: 0, body: shared.body },
            },
          },
        },
      },
      fetchImpl,
    });

    const events = await matrixSyncToDevice(sessionB, { fetchImpl });
    expect(events.length).toBe(1);
    const olmBody = extractOlmPrekeyBodyFromToDeviceContent(
      events[0]!.content,
      bobBundle!.curve25519,
    );
    expect(olmBody).toBeTruthy();

    const accepted = await bob.acceptRoomKeyViaOlm({
      roomId: ROOM,
      olmPrekeyBody: olmBody!,
    });
    expect(accepted).toEqual({ kind: "ok" });

    const outbound = await alice.encryptOutbound({ roomId: ROOM, body: "hello-mp3f-cs" });
    expect(outbound.kind).toBe("wire");
    if (outbound.kind !== "wire") {
      return;
    }
    const decrypted = await bob.decryptEvent({
      roomId: ROOM,
      eventId: "$mp3f1",
      body: outbound.ciphertext,
    });
    expect(decrypted).toEqual({ kind: "plaintext", body: "hello-mp3f-cs" });
  });
});
