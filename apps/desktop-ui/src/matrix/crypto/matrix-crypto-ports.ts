/**
 * MP3b — remaster MatrixCryptoPorts (mock honesty before vodozemac).
 * No @/app/features · no matrix-js-sdk · ≠ Olm Pass.
 */

export const MATRIX_ENCRYPTED_UNAVAILABLE_BODY = "[Encrypted — unavailable]";

export const MATRIX_ENCRYPTED_REFUSE_CLEARTEXT =
  "Matrix: encrypted room — cleartext send refused (crypto unwired)";

/** @deprecated MP3d wires CS send — kept for contract honesty strings. */
export const MATRIX_ENCRYPTED_CS_SEND_DEFERRED =
  "Matrix: encrypted payload ready — CS m.room.encrypted send deferred to MP3d";

export const MATRIX_MEGOLM_ALGORITHM = "m.megolm.v1.aes-sha2";

export type MatrixDecryptResult =
  | Readonly<{ kind: "plaintext"; body: string }>
  | Readonly<{
    kind: "unavailable";
    reason: "no_keys" | "not_encrypted" | "crypto_unwired";
  }>;

export type MatrixEncryptWire = Readonly<{
  kind: "wire";
  ciphertext: string;
  sessionId: string;
  senderKey: string;
  deviceId: string;
  algorithm: typeof MATRIX_MEGOLM_ALGORITHM;
}>;

export type MatrixEncryptResult =
  | MatrixEncryptWire
  | Readonly<{
    kind: "refuse_cleartext";
    reason: "room_encrypted_crypto_unwired" | "encrypt_failed";
  }>;

export type MatrixDeviceKeysStatus = Readonly<{
  deviceId: string;
  keysReady: boolean;
}>;

export type MatrixCryptoPorts = Readonly<{
  ensureDeviceKeys: () => Promise<MatrixDeviceKeysStatus>;
  isRoomEncrypted: (roomId: string) => Promise<boolean | "unknown">;
  decryptEvent: (params: Readonly<{
    roomId: string;
    eventId: string;
    body: string;
  }>) => Promise<MatrixDecryptResult>;
  encryptOutbound: (params: Readonly<{
    roomId: string;
    body: string;
  }>) => Promise<MatrixEncryptResult>;
}>;

export type CreateMockMatrixCryptoPortsParams = Readonly<{
  profileId?: string;
  deviceId?: string;
  /** Rooms treated as encrypted for honesty spike. */
  encryptedRoomIds?: ReadonlyArray<string>;
}>;

/**
 * MP3b mock: encrypted rooms refuse cleartext encrypt + decrypt → unavailable.
 * Real vodozemac lands in MP3c behind the same ports.
 */
export const createMockMatrixCryptoPorts = (
  params: CreateMockMatrixCryptoPortsParams = {},
): MatrixCryptoPorts => {
  const encrypted = new Set(
    (params.encryptedRoomIds ?? [])
      .map((id) => id.trim())
      .filter((id) => id.length > 0),
  );
  const deviceId = (params.deviceId?.trim() || "mp3b-mock-device").trim();

  return {
    ensureDeviceKeys: async () => ({
      deviceId,
      // Mock never claims real keys — honesty before MP3c.
      keysReady: false,
    }),
    isRoomEncrypted: async (roomId) => {
      const id = roomId.trim();
      if (!id) {
        return "unknown";
      }
      return encrypted.has(id);
    },
    decryptEvent: async ({ roomId }) => {
      if (encrypted.has(roomId.trim())) {
        return { kind: "unavailable", reason: "crypto_unwired" };
      }
      return { kind: "unavailable", reason: "not_encrypted" };
    },
    encryptOutbound: async ({ roomId }) => {
      if (encrypted.has(roomId.trim())) {
        return {
          kind: "refuse_cleartext",
          reason: "room_encrypted_crypto_unwired",
        };
      }
      return {
        kind: "refuse_cleartext",
        reason: "encrypt_failed",
      };
    },
  };
};
