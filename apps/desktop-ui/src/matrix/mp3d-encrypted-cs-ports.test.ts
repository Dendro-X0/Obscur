import { webcrypto } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createVodozemacMatrixCryptoPorts } from "./crypto";
import { createMatrixPorts } from "./matrix-ports";
import { clearMatrixSession, writeMatrixSession } from "./matrix-session";

const memory = new Map<string, string>();
const PROFILE = "mp3d-ports";
const ROOM = "!enc:example.org";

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
  clearMatrixSession(PROFILE);
  writeMatrixSession({
    homeserverUrl: "https://hs.example.org",
    userId: "@alice:example.org",
    accessToken: "tok",
    deviceId: "DEV",
  }, PROFILE);
});

describe("MP3d ports CS encrypted send", () => {
  it("sendText PUTs m.room.encrypted and listMessages decrypts ciphertext", async () => {
    const crypto = createVodozemacMatrixCryptoPorts({
      profileId: PROFILE,
      encryptedRoomIds: [ROOM],
    });
    await crypto.ensureDeviceKeys();
    const sessionKey = await crypto.exportRoomSessionKey(ROOM);
    await crypto.acceptRoomSessionKey(ROOM, sessionKey!);

    let putPath = "";
    let putBody: Record<string, unknown> = {};
    const fetchImpl = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/send/m.room.encrypted/")) {
        putPath = url;
        putBody = JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>;
        return new Response(JSON.stringify({ event_id: "$enc1" }), { status: 200 });
      }
      if (url.includes("/messages")) {
        return new Response(JSON.stringify({
          chunk: [
            {
              type: "m.room.encrypted",
              event_id: "$enc1",
              sender: "@alice:example.org",
              origin_server_ts: 1,
              content: {
                algorithm: putBody.algorithm,
                sender_key: putBody.sender_key,
                device_id: putBody.device_id,
                session_id: putBody.session_id,
                ciphertext: putBody.ciphertext,
              },
            },
          ],
        }), { status: 200 });
      }
      if (url.includes("/send/m.room.message/")) {
        throw new Error("cleartext send must not run for encrypted rooms");
      }
      return new Response("{}", { status: 200 });
    }) as typeof fetch;

    const ports = createMatrixPorts({ profileId: PROFILE, crypto, fetchImpl });
    const sent = await ports.sendText({ roomId: ROOM, body: "hello-mp3d" });
    expect(sent.eventId).toBe("$enc1");
    expect(putPath).toContain("/send/m.room.encrypted/");
    expect(putBody.ciphertext).toBeTruthy();
    expect(putBody.session_id).toBeTruthy();

    const messages = await ports.listMessages(ROOM);
    expect(messages).toHaveLength(1);
    expect(messages[0]?.body).toBe("hello-mp3d");
  });
});
