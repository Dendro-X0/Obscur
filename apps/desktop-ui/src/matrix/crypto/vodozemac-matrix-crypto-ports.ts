/**
 * MP3c/MP3d/MP3e — MatrixCryptoPorts backed by vodozemac (Megolm + Olm room-key wrap).
 * ≠ Olm Pass.
 */

import type { Account, GroupSession, InboundGroupSession } from "@kinsh/vodozemac-wasm";
import {
  MATRIX_MEGOLM_ALGORITHM,
  type MatrixCryptoPorts,
  type MatrixDecryptResult,
  type MatrixEncryptResult,
} from "./matrix-crypto-ports";
import {
  buildMatrixKeysUploadPayload,
  type MatrixKeysUploadPayload,
} from "./matrix-keys-upload";
import { loadVodozemac, parseJsonObject } from "./vodozemac-engine";

const ACCOUNT_STORAGE_PREFIX = "obscur.desktop-ui.matrix_vodozemac_account.v1";
const ROOM_KEY_WRAP_V = 1;
const ROOM_KEY_WRAP_TYPE = "m.room_key.megolm";

export type MatrixDeviceKeyBundle = Readonly<{
  curve25519: string;
  oneTimeKey: string;
}>;

export type MatrixOlmRoomKeyShareResult =
  | Readonly<{ kind: "olm_prekey"; body: string }>
  | Readonly<{ kind: "failed"; reason: "no_session_key" | "olm_failed" | "bad_peer_keys" }>;

export type MatrixOlmRoomKeyAcceptResult =
  | Readonly<{ kind: "ok" }>
  | Readonly<{ kind: "failed"; reason: "olm_failed" | "bad_payload" | "room_mismatch" }>;

export type VodozemacMatrixCryptoPorts = MatrixCryptoPorts & Readonly<{
  /** Product path: mark room encrypted after sync sees m.room.encrypted (≠ Olm Pass). */
  markRoomEncrypted: (roomId: string) => void;
  /** Lab/unit: share Megolm session key (plaintext — prefer shareRoomKeyViaOlm). */
  acceptRoomSessionKey: (roomId: string, sessionKey: string) => Promise<void>;
  /** Lab/unit: export current outbound Megolm session key for a room. */
  exportRoomSessionKey: (roomId: string) => Promise<string | null>;
  /** MP3e: publishable identity + one unpublished OTK for peer Olm outbound. */
  exportDeviceKeyBundle: () => Promise<MatrixDeviceKeyBundle | null>;
  /** MP3e: wrap Megolm sessionKey in Olm prekey message to peer device. */
  shareRoomKeyViaOlm: (params: Readonly<{
    roomId: string;
    theirCurve25519: string;
    theirOneTimeKey: string;
  }>) => Promise<MatrixOlmRoomKeyShareResult>;
  /** MP3e: unwrap Olm prekey → install inbound Megolm for room. */
  acceptRoomKeyViaOlm: (params: Readonly<{
    roomId: string;
    olmPrekeyBody: string;
  }>) => Promise<MatrixOlmRoomKeyAcceptResult>;
  /** MP3g: signed /keys/upload body (device + OTKs). */
  buildKeysUploadPayload: (params: Readonly<{ userId: string }>) => Promise<MatrixKeysUploadPayload | null>;
  /** MP3g: after successful upload — mark OTKs published + persist pickle. */
  markKeysPublished: () => Promise<void>;
  /** MP3g: identity curve25519 for claim/sendToDevice addressing. */
  exportIdentityCurve25519: () => Promise<string | null>;
}>;

export type CreateVodozemacMatrixCryptoPortsParams = Readonly<{
  profileId: string;
  deviceId?: string;
  encryptedRoomIds?: ReadonlyArray<string>;
}>;

const accountStorageKey = (profileId: string): string => (
  `${ACCOUNT_STORAGE_PREFIX}:${profileId.trim() || "default"}`
);

const readAccountPickle = (profileId: string): string | null => {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return window.localStorage.getItem(accountStorageKey(profileId));
  } catch {
    return null;
  }
};

const writeAccountPickle = (profileId: string, pickle: string): void => {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(accountStorageKey(profileId), pickle);
  } catch {
    // Quota / private mode — in-memory account still works for the session.
  }
};

const curve25519Of = (account: Account): string => {
  const keys = parseJsonObject(account.identityKeys());
  return typeof keys.curve25519 === "string" ? keys.curve25519 : "";
};

export const createVodozemacMatrixCryptoPorts = (
  params: CreateVodozemacMatrixCryptoPortsParams,
): VodozemacMatrixCryptoPorts => {
  const profileId = params.profileId.trim() || "default";
  const deviceId = (params.deviceId?.trim() || `mp3c-${profileId}`).trim();
  const encrypted = new Set(
    (params.encryptedRoomIds ?? [])
      .map((id) => id.trim())
      .filter((id) => id.length > 0),
  );

  let accountReady = false;
  let cachedAccount: Account | null = null;
  const outboundByRoom = new Map<string, GroupSession>();
  const inboundByRoom = new Map<string, InboundGroupSession>();

  const ensureAccount = async (): Promise<Account> => {
    if (cachedAccount) {
      return cachedAccount;
    }
    const vz = await loadVodozemac();
    const pickle = readAccountPickle(profileId);
    if (pickle) {
      try {
        const restored = vz.Account.fromPickle(pickle);
        restored.identityKeys();
        cachedAccount = restored;
        accountReady = true;
        return restored;
      } catch {
        // Fall through to fresh account.
      }
    }
    const account = new vz.Account();
    account.generateOneTimeKeys(10);
    writeAccountPickle(profileId, account.pickle());
    cachedAccount = account;
    accountReady = true;
    return account;
  };

  const ensureOutbound = async (roomId: string): Promise<GroupSession> => {
    const existing = outboundByRoom.get(roomId);
    if (existing) {
      return existing;
    }
    const vz = await loadVodozemac();
    const session = new vz.GroupSession();
    outboundByRoom.set(roomId, session);
    return session;
  };

  return {
    ensureDeviceKeys: async () => {
      await ensureAccount();
      return { deviceId, keysReady: accountReady };
    },
    markRoomEncrypted: (roomId) => {
      const id = roomId.trim();
      if (id) {
        encrypted.add(id);
      }
    },
    isRoomEncrypted: async (roomId) => {
      const id = roomId.trim();
      if (!id) {
        return "unknown";
      }
      return encrypted.has(id);
    },
    encryptOutbound: async ({ roomId, body }): Promise<MatrixEncryptResult> => {
      const id = roomId.trim();
      if (!encrypted.has(id)) {
        return { kind: "refuse_cleartext", reason: "encrypt_failed" };
      }
      try {
        const account = await ensureAccount();
        const senderKey = curve25519Of(account);
        if (!senderKey) {
          return { kind: "refuse_cleartext", reason: "encrypt_failed" };
        }
        const session = await ensureOutbound(id);
        const sessionId = session.sessionId();
        const ciphertext = session.encrypt(body);
        return {
          kind: "wire",
          ciphertext,
          sessionId,
          senderKey,
          deviceId,
          algorithm: MATRIX_MEGOLM_ALGORITHM,
        };
      } catch {
        return { kind: "refuse_cleartext", reason: "encrypt_failed" };
      }
    },
    decryptEvent: async ({ roomId, body }): Promise<MatrixDecryptResult> => {
      const id = roomId.trim();
      if (!encrypted.has(id)) {
        return { kind: "unavailable", reason: "not_encrypted" };
      }
      const inbound = inboundByRoom.get(id);
      if (!inbound) {
        return { kind: "unavailable", reason: "no_keys" };
      }
      try {
        const decoded = parseJsonObject(inbound.decrypt(body));
        const plaintext = typeof decoded.plaintext === "string" ? decoded.plaintext : null;
        if (!plaintext) {
          return { kind: "unavailable", reason: "no_keys" };
        }
        return { kind: "plaintext", body: plaintext };
      } catch {
        return { kind: "unavailable", reason: "no_keys" };
      }
    },
    acceptRoomSessionKey: async (roomId, sessionKey) => {
      const id = roomId.trim();
      const key = sessionKey.trim();
      if (!id || !key) {
        return;
      }
      const vz = await loadVodozemac();
      inboundByRoom.set(id, new vz.InboundGroupSession(key));
    },
    exportRoomSessionKey: async (roomId) => {
      const id = roomId.trim();
      const session = outboundByRoom.get(id) ?? (encrypted.has(id) ? await ensureOutbound(id) : null);
      return session?.sessionKey() ?? null;
    },
    exportDeviceKeyBundle: async () => {
      try {
        const account = await ensureAccount();
        const curve25519 = curve25519Of(account);
        if (!curve25519) {
          return null;
        }
        let otkMap = parseJsonObject(account.oneTimeKeys()).curve25519;
        if (!otkMap || typeof otkMap !== "object" || Array.isArray(otkMap)) {
          account.generateOneTimeKeys(5);
          otkMap = parseJsonObject(account.oneTimeKeys()).curve25519;
        }
        if (!otkMap || typeof otkMap !== "object" || Array.isArray(otkMap)) {
          return null;
        }
        const entries = Object.entries(otkMap as Record<string, unknown>)
          .map(([entryId, key]) => ({ entryId, key: typeof key === "string" ? key : "" }))
          .filter((row) => row.key.length > 0);
        if (entries.length === 0) {
          return null;
        }
        return { curve25519, oneTimeKey: entries[0]!.key };
      } catch {
        return null;
      }
    },
    shareRoomKeyViaOlm: async ({ roomId, theirCurve25519, theirOneTimeKey }) => {
      const id = roomId.trim();
      const peerId = theirCurve25519.trim();
      const peerOtk = theirOneTimeKey.trim();
      if (!id || !peerId || !peerOtk) {
        return { kind: "failed", reason: "bad_peer_keys" };
      }
      try {
        const existing = outboundByRoom.get(id);
        const megolm = existing ?? (encrypted.has(id) ? await ensureOutbound(id) : null);
        const sessionKey = megolm?.sessionKey() ?? null;
        if (!sessionKey) {
          return { kind: "failed", reason: "no_session_key" };
        }
        const account = await ensureAccount();
        const olmSession = account.createOutboundSession(peerId, peerOtk);
        const payload = JSON.stringify({
          v: ROOM_KEY_WRAP_V,
          type: ROOM_KEY_WRAP_TYPE,
          room_id: id,
          session_key: sessionKey,
        });
        const encryptedMsg = parseJsonObject(olmSession.encrypt(payload));
        const body = typeof encryptedMsg.body === "string" ? encryptedMsg.body : "";
        const messageType = encryptedMsg.type;
        if (!body || (messageType !== 0 && messageType !== "0")) {
          return { kind: "failed", reason: "olm_failed" };
        }
        return { kind: "olm_prekey", body };
      } catch {
        return { kind: "failed", reason: "olm_failed" };
      }
    },
    acceptRoomKeyViaOlm: async ({ roomId, olmPrekeyBody }) => {
      const id = roomId.trim();
      const prekey = olmPrekeyBody.trim();
      if (!id || !prekey) {
        return { kind: "failed", reason: "bad_payload" };
      }
      try {
        const account = await ensureAccount();
        const inbound = account.createInboundSession(prekey);
        const plaintext = inbound.plaintext;
        inbound.takeSession();
        const payload = parseJsonObject(plaintext);
        if (payload.v !== ROOM_KEY_WRAP_V || payload.type !== ROOM_KEY_WRAP_TYPE) {
          return { kind: "failed", reason: "bad_payload" };
        }
        if (typeof payload.room_id !== "string" || payload.room_id.trim() !== id) {
          return { kind: "failed", reason: "room_mismatch" };
        }
        const sessionKey = typeof payload.session_key === "string" ? payload.session_key.trim() : "";
        if (!sessionKey) {
          return { kind: "failed", reason: "bad_payload" };
        }
        const vz = await loadVodozemac();
        inboundByRoom.set(id, new vz.InboundGroupSession(sessionKey));
        return { kind: "ok" };
      } catch {
        return { kind: "failed", reason: "olm_failed" };
      }
    },
    buildKeysUploadPayload: async ({ userId }) => {
      try {
        const account = await ensureAccount();
        return buildMatrixKeysUploadPayload({
          account,
          userId,
          deviceId,
        });
      } catch {
        return null;
      }
    },
    markKeysPublished: async () => {
      const account = await ensureAccount();
      account.markKeysAsPublished();
      writeAccountPickle(profileId, account.pickle());
    },
    exportIdentityCurve25519: async () => {
      try {
        const account = await ensureAccount();
        const curve = curve25519Of(account);
        return curve || null;
      } catch {
        return null;
      }
    },
  };
};
