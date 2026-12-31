import { webcrypto } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createVodozemacMatrixCryptoPorts } from "./vodozemac-matrix-crypto-ports";

const memory = new Map<string, string>();
const ROOM = "!enc:example.org";

beforeEach(() => {
  memory.clear();
  // Vodozemac RNG uses window.crypto when window is present — keep webcrypto.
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

describe("MP3c vodozemac MatrixCryptoPorts", () => {
  it("ensureDeviceKeys marks keysReady after Account create", async () => {
    const crypto = createVodozemacMatrixCryptoPorts({
      profileId: "alice",
      encryptedRoomIds: [ROOM],
    });
    const status = await crypto.ensureDeviceKeys();
    expect(status.keysReady).toBe(true);
    expect(status.deviceId).toContain("alice");
  });

  it("Megolm roundtrip: encrypt wire → accept session key → decrypt plaintext", async () => {
    const alice = createVodozemacMatrixCryptoPorts({
      profileId: "alice",
      encryptedRoomIds: [ROOM],
    });
    const bob = createVodozemacMatrixCryptoPorts({
      profileId: "bob",
      encryptedRoomIds: [ROOM],
    });

    await alice.ensureDeviceKeys();
    await bob.ensureDeviceKeys();

    // Megolm: sessionKey() is for the *current* index — export before encrypt.
    const sessionKey = await alice.exportRoomSessionKey(ROOM);
    expect(sessionKey).toBeTruthy();
    await bob.acceptRoomSessionKey(ROOM, sessionKey!);

    const outbound = await alice.encryptOutbound({
      roomId: ROOM,
      body: "hello-mp3c",
    });
    expect(outbound.kind).toBe("wire");
    if (outbound.kind !== "wire") {
      return;
    }
    expect(outbound.sessionId.length).toBeGreaterThan(0);
    expect(outbound.senderKey.length).toBeGreaterThan(0);

    const decrypted = await bob.decryptEvent({
      roomId: ROOM,
      eventId: "$e1",
      body: outbound.ciphertext,
    });
    expect(decrypted).toEqual({ kind: "plaintext", body: "hello-mp3c" });
  });

  it("decrypt without inbound key stays unavailable · cleartext still refused for encrypt on clear room", async () => {
    const crypto = createVodozemacMatrixCryptoPorts({
      profileId: "carol",
      encryptedRoomIds: [ROOM],
    });
    await crypto.ensureDeviceKeys();

    const missing = await crypto.decryptEvent({
      roomId: ROOM,
      eventId: "$x",
      body: "not-a-real-ciphertext",
    });
    expect(missing).toEqual({ kind: "unavailable", reason: "no_keys" });

    const clearRefuse = await crypto.encryptOutbound({
      roomId: "!clear:example.org",
      body: "nope",
    });
    expect(clearRefuse.kind).toBe("refuse_cleartext");
  });
});
