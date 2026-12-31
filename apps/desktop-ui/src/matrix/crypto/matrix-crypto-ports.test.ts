import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  MATRIX_ENCRYPTED_REFUSE_CLEARTEXT,
  MATRIX_ENCRYPTED_UNAVAILABLE_BODY,
  createMockMatrixCryptoPorts,
} from "./matrix-crypto-ports";
import { createMatrixPorts } from "../matrix-ports";
import { clearMatrixSession, writeMatrixSession } from "../matrix-session";

const PROFILE = "mp3b-test";
const ENC_ROOM = "!encrypted:example.org";
const CLEAR_ROOM = "!clear:example.org";
const memory = new Map<string, string>();

beforeEach(() => {
  memory.clear();
  vi.stubGlobal("window", {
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
  clearMatrixSession(PROFILE);
});

afterEach(() => {
  clearMatrixSession(PROFILE);
});

describe("MP3b MatrixCryptoPorts mock honesty", () => {
  it("ensureDeviceKeys never claims keysReady on mock", async () => {
    const crypto = createMockMatrixCryptoPorts({ profileId: PROFILE });
    const status = await crypto.ensureDeviceKeys();
    expect(status.keysReady).toBe(false);
    expect(status.deviceId.length).toBeGreaterThan(0);
  });

  it("encryptOutbound refuses cleartext for encrypted rooms", async () => {
    const crypto = createMockMatrixCryptoPorts({
      encryptedRoomIds: [ENC_ROOM],
    });
    expect(await crypto.isRoomEncrypted(ENC_ROOM)).toBe(true);
    expect(await crypto.isRoomEncrypted(CLEAR_ROOM)).toBe(false);
    const outbound = await crypto.encryptOutbound({
      roomId: ENC_ROOM,
      body: "secret",
    });
    expect(outbound.kind).toBe("refuse_cleartext");
  });

  it("decryptEvent returns unavailable for encrypted rooms", async () => {
    const crypto = createMockMatrixCryptoPorts({
      encryptedRoomIds: [ENC_ROOM],
    });
    const result = await crypto.decryptEvent({
      roomId: ENC_ROOM,
      eventId: "$e1",
      body: "ciphertext",
    });
    expect(result).toEqual({ kind: "unavailable", reason: "crypto_unwired" });
  });

  it("sendText refuses cleartext when room encrypted · never hits CS send", async () => {
    writeMatrixSession({
      homeserverUrl: "https://hs.example.org",
      userId: "@alice:example.org",
      accessToken: "tok",
      deviceId: "DEV",
    }, PROFILE);

    const crypto = createMockMatrixCryptoPorts({
      encryptedRoomIds: [ENC_ROOM],
    });

    let sendHit = false;
    const fetchImpl = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/send/")) {
        sendHit = true;
      }
      return new Response("{}", { status: 200 });
    }) as typeof fetch;

    const ports = createMatrixPorts({
      profileId: PROFILE,
      crypto,
      fetchImpl,
    });

    await expect(
      ports.sendText({ roomId: ENC_ROOM, body: "hello" }),
    ).rejects.toThrow(MATRIX_ENCRYPTED_REFUSE_CLEARTEXT);
    expect(sendHit).toBe(false);
  });

  it("listMessages maps encrypted rooms to unavailable body", async () => {
    writeMatrixSession({
      homeserverUrl: "https://hs.example.org",
      userId: "@alice:example.org",
      accessToken: "tok",
      deviceId: "DEV",
    }, PROFILE);

    const crypto = createMockMatrixCryptoPorts({
      encryptedRoomIds: [ENC_ROOM],
    });

    const fetchImpl = (async () => (
      new Response(JSON.stringify({
        chunk: [
          {
            type: "m.room.message",
            event_id: "$cipher1",
            sender: "@bob:example.org",
            origin_server_ts: 1_700_000_000_000,
            content: { body: "ciphertext-blob", msgtype: "m.text" },
          },
        ],
      }), { status: 200 })
    )) as typeof fetch;

    const ports = createMatrixPorts({
      profileId: PROFILE,
      crypto,
      fetchImpl,
    });

    const messages = await ports.listMessages(ENC_ROOM);
    expect(messages).toHaveLength(1);
    expect(messages[0]?.body).toBe(MATRIX_ENCRYPTED_UNAVAILABLE_BODY);
  });
});
