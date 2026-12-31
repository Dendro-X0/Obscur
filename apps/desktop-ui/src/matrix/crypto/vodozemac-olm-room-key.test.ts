import { webcrypto } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createVodozemacMatrixCryptoPorts } from "./vodozemac-matrix-crypto-ports";

const memory = new Map<string, string>();
const ROOM = "!enc-olm:example.org";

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

describe("MP3e Olm multi-device room-key share", () => {
  it("Alice wraps Megolm sessionKey via Olm · Bob unwraps · decrypts ciphertext", async () => {
    const alice = createVodozemacMatrixCryptoPorts({
      profileId: "mp3e-alice",
      encryptedRoomIds: [ROOM],
    });
    const bob = createVodozemacMatrixCryptoPorts({
      profileId: "mp3e-bob",
      encryptedRoomIds: [ROOM],
    });

    await alice.ensureDeviceKeys();
    await bob.ensureDeviceKeys();

    const bobBundle = await bob.exportDeviceKeyBundle();
    expect(bobBundle).toBeTruthy();
    expect(bobBundle!.curve25519.length).toBeGreaterThan(0);
    expect(bobBundle!.oneTimeKey.length).toBeGreaterThan(0);

    // Megolm sessionKey must be captured before encrypt advances the ratchet.
    const shared = await alice.shareRoomKeyViaOlm({
      roomId: ROOM,
      theirCurve25519: bobBundle!.curve25519,
      theirOneTimeKey: bobBundle!.oneTimeKey,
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

    const outbound = await alice.encryptOutbound({
      roomId: ROOM,
      body: "hello-mp3e-olm",
    });
    expect(outbound.kind).toBe("wire");
    if (outbound.kind !== "wire") {
      return;
    }

    const decrypted = await bob.decryptEvent({
      roomId: ROOM,
      eventId: "$mp3e1",
      body: outbound.ciphertext,
    });
    expect(decrypted).toEqual({ kind: "plaintext", body: "hello-mp3e-olm" });
  });

  it("accept with wrong room id fails closed · without Olm share decrypt stays unavailable", async () => {
    const alice = createVodozemacMatrixCryptoPorts({
      profileId: "mp3e-alice2",
      encryptedRoomIds: [ROOM],
    });
    const bob = createVodozemacMatrixCryptoPorts({
      profileId: "mp3e-bob2",
      encryptedRoomIds: [ROOM],
    });
    await alice.ensureDeviceKeys();
    await bob.ensureDeviceKeys();
    const bobBundle = await bob.exportDeviceKeyBundle();
    expect(bobBundle).toBeTruthy();

    const shared = await alice.shareRoomKeyViaOlm({
      roomId: ROOM,
      theirCurve25519: bobBundle!.curve25519,
      theirOneTimeKey: bobBundle!.oneTimeKey,
    });
    expect(shared.kind).toBe("olm_prekey");
    if (shared.kind !== "olm_prekey") {
      return;
    }

    const mismatch = await bob.acceptRoomKeyViaOlm({
      roomId: "!other:example.org",
      olmPrekeyBody: shared.body,
    });
    expect(mismatch.kind).toBe("failed");
    if (mismatch.kind === "failed") {
      expect(mismatch.reason).toBe("room_mismatch");
    }

    const missing = await bob.decryptEvent({
      roomId: ROOM,
      eventId: "$x",
      body: "not-ciphertext",
    });
    expect(missing).toEqual({ kind: "unavailable", reason: "no_keys" });
  });
});
