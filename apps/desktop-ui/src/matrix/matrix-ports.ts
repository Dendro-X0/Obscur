/**
 * MP1/MP3b/MP3d/MP3k — remaster MatrixPorts (cleartext + encrypted CS + session keys publish).
 */

import {
  MATRIX_ENCRYPTED_REFUSE_CLEARTEXT,
  MATRIX_ENCRYPTED_UNAVAILABLE_BODY,
  type MatrixCryptoPorts,
  type MatrixDeviceKeysStatus,
  type VodozemacMatrixCryptoPorts,
} from "./crypto";
import {
  matrixListRoomMessages,
  matrixLoginPassword,
  matrixSendRoomEncrypted,
  matrixSendRoomText,
  matrixSyncRooms,
  matrixWhoami,
} from "./matrix-cs-client";
import {
  publishMatrixSessionDeviceKeys,
  type MatrixKeysPublishResult,
} from "./matrix-keys-session-publish";
import {
  clearMatrixSession,
  hasMatrixSession,
  readMatrixSession,
  writeMatrixSession,
  type MatrixSession,
} from "./matrix-session";

export type MatrixRoomRow = Readonly<{
  id: string;
  title: string;
  preview: string;
  updatedAtUnixMs: number;
}>;

export type MatrixMessageRow = Readonly<{
  id: string;
  roomId: string;
  body: string;
  direction: "in" | "out";
  sentAtUnixMs: number;
}>;

export type MatrixPorts = Readonly<{
  profileId: string;
  hasSession: () => boolean;
  getSession: () => MatrixSession | null;
  loginPassword: (params: Readonly<{
    homeserverUrl: string;
    userId: string;
    password: string;
  }>) => Promise<MatrixSession>;
  loginAccessToken: (params: Readonly<{
    homeserverUrl: string;
    accessToken: string;
    userId?: string;
  }>) => Promise<MatrixSession>;
  logout: () => void;
  /** MP3k — upload+query device keys for current session (≠ Olm Pass). */
  publishDeviceKeys: () => Promise<MatrixKeysPublishResult>;
  getLastKeysPublishResult: () => MatrixKeysPublishResult | null;
  /** Olm product path tip — true when vodozemac crypto ports are wired (≠ Olm Pass). */
  olmProductPathWired: () => boolean;
  /** Ensure local vodozemac device keys when product path wired · ≠ Olm Pass. */
  ensureOlmDeviceKeys: () => Promise<MatrixDeviceKeysStatus | null>;
  listRooms: () => Promise<ReadonlyArray<MatrixRoomRow>>;
  listMessages: (roomId: string) => Promise<ReadonlyArray<MatrixMessageRow>>;
  sendText: (params: Readonly<{
    roomId: string;
    body: string;
  }>) => Promise<Readonly<{ eventId: string }>>;
}>;

const isVodozemacCrypto = (
  crypto: MatrixCryptoPorts | undefined,
): crypto is VodozemacMatrixCryptoPorts => (
  Boolean(crypto && typeof (crypto as VodozemacMatrixCryptoPorts).markRoomEncrypted === "function")
);

export type CreateMatrixPortsParams = Readonly<{
  profileId: string;
  fetchImpl?: typeof fetch;
  /** MP3b+ — when set, encrypted rooms refuse cleartext / route Megolm wire. */
  crypto?: MatrixCryptoPorts;
}>;

export const createMatrixPorts = (
  params: CreateMatrixPortsParams,
): MatrixPorts => {
  const profileId = params.profileId.trim() || "default";
  const fetchImpl = params.fetchImpl;
  const crypto = params.crypto;
  let lastKeysPublish: MatrixKeysPublishResult | null = null;

  const publishDeviceKeys = async (): Promise<MatrixKeysPublishResult> => {
    const session = readMatrixSession(profileId);
    if (!session) {
      lastKeysPublish = {
        ok: false,
        uploadOk: false,
        otkUploadSkipped: false,
        queryOk: false,
        selfDeviceFound: false,
        curve25519Present: false,
        detail: "No Matrix session — log in first",
        deviceId: null,
      };
      return lastKeysPublish;
    }
    lastKeysPublish = await publishMatrixSessionDeviceKeys({
      session,
      profileId,
      fetchImpl,
      crypto,
    });
    return lastKeysPublish;
  };

  const afterLoginPublish = async (session: MatrixSession): Promise<void> => {
    lastKeysPublish = await publishMatrixSessionDeviceKeys({
      session,
      profileId,
      fetchImpl,
      crypto,
    });
  };

  return {
    profileId,
    hasSession: () => hasMatrixSession(profileId),
    getSession: () => readMatrixSession(profileId),
    olmProductPathWired: () => Boolean(crypto),
    ensureOlmDeviceKeys: async () => {
      if (!crypto) {
        return null;
      }
      return crypto.ensureDeviceKeys();
    },
    loginPassword: async ({ homeserverUrl, userId, password }) => {
      const result = await matrixLoginPassword({
        homeserverUrl,
        userId,
        password,
        fetchImpl,
      });
      const session: MatrixSession = {
        homeserverUrl: result.homeserverUrl,
        userId: result.userId,
        accessToken: result.accessToken,
        deviceId: result.deviceId,
      };
      writeMatrixSession(session, profileId);
      await afterLoginPublish(session);
      return session;
    },
    loginAccessToken: async ({ homeserverUrl, accessToken, userId }) => {
      const whoami = await matrixWhoami({
        homeserverUrl,
        accessToken,
        fetchImpl,
      });
      const session: MatrixSession = {
        homeserverUrl: homeserverUrl.trim().replace(/\/+$/, ""),
        userId: whoami.userId || userId?.trim() || "",
        accessToken: accessToken.trim(),
        deviceId: whoami.deviceId,
      };
      writeMatrixSession(session, profileId);
      await afterLoginPublish(session);
      return session;
    },
    logout: () => {
      clearMatrixSession(profileId);
      lastKeysPublish = null;
    },
    publishDeviceKeys,
    getLastKeysPublishResult: () => lastKeysPublish,
    listRooms: async () => {
      const session = readMatrixSession(profileId);
      if (!session) {
        throw new Error("Matrix: no session — log in via Settings → Matrix");
      }
      const rooms = await matrixSyncRooms(session, { fetchImpl });
      return rooms.map((room) => ({
        id: room.roomId,
        title: room.title,
        preview: room.lastMessagePreview,
        updatedAtUnixMs: room.lastMessageAtUnixMs,
      }));
    },
    listMessages: async (roomId) => {
      const session = readMatrixSession(profileId);
      if (!session) {
        throw new Error("Matrix: no session");
      }
      const rows = await matrixListRoomMessages(session, roomId, { fetchImpl });
      const roomEncrypted = crypto
        ? await crypto.isRoomEncrypted(roomId)
        : false;

      const mapped: MatrixMessageRow[] = [];
      for (const row of rows) {
        if (row.encrypted === true && isVodozemacCrypto(crypto)) {
          crypto.markRoomEncrypted(roomId);
        }
        let body = row.body;
        const needsDecrypt = Boolean(crypto) && (
          row.encrypted === true || roomEncrypted === true
        );
        if (needsDecrypt && crypto) {
          const decrypted = await crypto.decryptEvent({
            roomId,
            eventId: row.eventId,
            body: row.body,
          });
          body = decrypted.kind === "plaintext"
            ? decrypted.body
            : MATRIX_ENCRYPTED_UNAVAILABLE_BODY;
        }
        mapped.push({
          id: row.eventId,
          roomId: row.roomId,
          body,
          direction: row.senderUserId === session.userId ? "out" as const : "in" as const,
          sentAtUnixMs: row.sentAtUnixMs,
        });
      }
      return mapped;
    },
    sendText: async ({ roomId, body }) => {
      const session = readMatrixSession(profileId);
      if (!session) {
        throw new Error("Matrix: no session");
      }
      if (crypto) {
        const encrypted = await crypto.isRoomEncrypted(roomId);
        if (encrypted === true) {
          const outbound = await crypto.encryptOutbound({ roomId, body });
          if (outbound.kind === "refuse_cleartext") {
            throw new Error(MATRIX_ENCRYPTED_REFUSE_CLEARTEXT);
          }
          // MP3d — CS m.room.encrypted
          return matrixSendRoomEncrypted(session, {
            roomId,
            ciphertext: outbound.ciphertext,
            sessionId: outbound.sessionId,
            senderKey: outbound.senderKey,
            deviceId: outbound.deviceId || session.deviceId || "obscur",
            algorithm: outbound.algorithm,
            fetchImpl,
          });
        }
      }
      return matrixSendRoomText(session, { roomId, body, fetchImpl });
    },
  };
};
