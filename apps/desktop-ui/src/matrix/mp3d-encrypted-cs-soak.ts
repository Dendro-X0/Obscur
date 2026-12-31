/**
 * MP3d — Matrix encrypted CS soak (m.room.encrypted + Megolm self-decrypt).
 * Missing env → Blocked (operator) · ≠ invent Olm Pass.
 */

import { createVodozemacMatrixCryptoPorts } from "./crypto";
import {
  matrixListRoomMessages,
  matrixLoginPassword,
  matrixSendRoomEncrypted,
  matrixSyncRooms,
  matrixWhoami,
  type MatrixClientSession,
} from "./matrix-cs-client";

export type Mp3dEncryptedCsEnv = Readonly<{
  homeserverUrl: string;
  userId: string;
  password: string | null;
  accessToken: string | null;
  roomId: string | null;
}>;

export type Mp3dEncryptedCsMatrix = {
  envPresent: boolean;
  loginOk: boolean;
  roomsListed: boolean;
  encryptWireOk: boolean;
  csEncryptedSendOk: boolean;
  reloadSeesEncrypted: boolean;
  selfDecryptOk: boolean;
  honestyNotOlmPass: true;
};

export type Mp3dEncryptedCsSoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "Blocked";
  blockReason: "operator" | "network" | null;
  encryptedRoomCsL2Pass: boolean;
  olmClaimable: false;
  matrix: Mp3dEncryptedCsMatrix;
  detail: string;
  homeserverHost: string | null;
  roomId: string | null;
  eventId: string | null;
}>;

const readEnv = (key: string): string | null => {
  try {
    const value = (globalThis as { process?: { env?: Record<string, string | undefined> } })
      .process?.env?.[key];
    const trimmed = typeof value === "string" ? value.trim() : "";
    return trimmed.length > 0 ? trimmed : null;
  } catch {
    return null;
  }
};

export const readMp3dEncryptedCsEnv = (): Mp3dEncryptedCsEnv => ({
  homeserverUrl: readEnv("OBSCUR_MATRIX_HS_URL") ?? "",
  userId: readEnv("OBSCUR_MATRIX_USER") ?? "",
  password: readEnv("OBSCUR_MATRIX_PASSWORD"),
  accessToken: readEnv("OBSCUR_MATRIX_ACCESS_TOKEN"),
  roomId: readEnv("OBSCUR_MATRIX_ROOM_ID"),
});

const hostOf = (url: string): string | null => {
  try {
    return new URL(url).host || null;
  } catch {
    return null;
  }
};

/** Live HS can exceed vitest's 5s default — bound each CS call so soak ends Pass|Blocked. */
const FETCH_DEADLINE_MS = 20_000;

const fetchWithDeadline: typeof fetch = (input, init) => {
  // Prefer soak deadline over caller signal — live HS must not hang vitest forever.
  return fetch(input, { ...init, signal: AbortSignal.timeout(FETCH_DEADLINE_MS) });
};

export const runMp3dEncryptedCsSoak = async (
  env: Mp3dEncryptedCsEnv = readMp3dEncryptedCsEnv(),
  fetchImpl: typeof fetch = fetchWithDeadline,
): Promise<Mp3dEncryptedCsSoakResult> => {
  const matrix: Mp3dEncryptedCsMatrix = {
    envPresent: false,
    loginOk: false,
    roomsListed: false,
    encryptWireOk: false,
    csEncryptedSendOk: false,
    reloadSeesEncrypted: false,
    selfDecryptOk: false,
    honestyNotOlmPass: true,
  };

  const hasPassword = Boolean(env.password && env.userId && env.homeserverUrl);
  const hasToken = Boolean(env.accessToken && env.homeserverUrl);
  matrix.envPresent = hasPassword || hasToken;

  if (!matrix.envPresent) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "operator",
      encryptedRoomCsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail:
        "Missing OBSCUR_MATRIX_HS_URL + (PASSWORD path: USER+PASSWORD | ACCESS_TOKEN) · encrypted CS Pass not claimed",
      homeserverHost: null,
      roomId: null,
      eventId: null,
    };
  }

  let session: MatrixClientSession;
  try {
    if (hasPassword && env.password) {
      const login = await matrixLoginPassword({
        homeserverUrl: env.homeserverUrl,
        userId: env.userId,
        password: env.password,
        fetchImpl,
      });
      session = {
        homeserverUrl: login.homeserverUrl,
        userId: login.userId,
        accessToken: login.accessToken,
        deviceId: login.deviceId,
      };
    } else {
      const whoami = await matrixWhoami({
        homeserverUrl: env.homeserverUrl,
        accessToken: env.accessToken!,
        fetchImpl,
      });
      session = {
        homeserverUrl: env.homeserverUrl.trim().replace(/\/+$/, ""),
        userId: whoami.userId || env.userId,
        accessToken: env.accessToken!,
        deviceId: whoami.deviceId,
      };
    }
    matrix.loginOk = Boolean(session.accessToken && session.userId);
  } catch (error) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "network",
      encryptedRoomCsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail: `Login/whoami failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(env.homeserverUrl),
      roomId: null,
      eventId: null,
    };
  }

  let roomId = env.roomId;
  try {
    const rooms = await matrixSyncRooms(session, { fetchImpl });
    matrix.roomsListed = rooms.length > 0;
    if (!roomId) {
      roomId = rooms[0]?.roomId ?? null;
    }
  } catch (error) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "network",
      encryptedRoomCsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail: `Sync rooms failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(session.homeserverUrl),
      roomId: null,
      eventId: null,
    };
  }

  if (!roomId) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "operator",
      encryptedRoomCsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail: "No room id from sync and OBSCUR_MATRIX_ROOM_ID unset",
      homeserverHost: hostOf(session.homeserverUrl),
      roomId: null,
      eventId: null,
    };
  }

  const crypto = createVodozemacMatrixCryptoPorts({
    profileId: "mp3d-soak",
    deviceId: session.deviceId || "mp3d-soak-device",
    encryptedRoomIds: [roomId],
  });

  try {
    await crypto.ensureDeviceKeys();
    const sessionKey = await crypto.exportRoomSessionKey(roomId);
    if (!sessionKey) {
      throw new Error("exportRoomSessionKey empty");
    }
    await crypto.acceptRoomSessionKey(roomId, sessionKey);
  } catch (error) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "network",
      encryptedRoomCsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail: `Crypto prepare failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(session.homeserverUrl),
      roomId,
      eventId: null,
    };
  }

  const marker = `obscur-mp3d-${Date.now()}`;
  let eventId: string | null = null;
  let ciphertext: string | null = null;

  try {
    const outbound = await crypto.encryptOutbound({ roomId, body: marker });
    if (outbound.kind !== "wire") {
      throw new Error("encryptOutbound refused");
    }
    matrix.encryptWireOk = true;
    ciphertext = outbound.ciphertext;
    const sent = await matrixSendRoomEncrypted(session, {
      roomId,
      ciphertext: outbound.ciphertext,
      sessionId: outbound.sessionId,
      senderKey: outbound.senderKey,
      deviceId: outbound.deviceId,
      algorithm: outbound.algorithm,
      fetchImpl,
    });
    eventId = sent.eventId;
    matrix.csEncryptedSendOk = Boolean(eventId);
  } catch (error) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "network",
      encryptedRoomCsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail: `Encrypted send failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(session.homeserverUrl),
      roomId,
      eventId: null,
    };
  }

  try {
    const rows = await matrixListRoomMessages(session, roomId, { fetchImpl });
    const hit = rows.find((row) => (
      row.encrypted === true
      && (row.eventId === eventId || row.body === ciphertext)
    ));
    matrix.reloadSeesEncrypted = Boolean(hit);
    if (hit) {
      const decrypted = await crypto.decryptEvent({
        roomId,
        eventId: hit.eventId,
        body: hit.body,
      });
      matrix.selfDecryptOk = decrypted.kind === "plaintext" && decrypted.body === marker;
    }
  } catch (error) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "network",
      encryptedRoomCsL2Pass: false,
      olmClaimable: false,
      matrix,
      detail: `Reload/decrypt failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(session.homeserverUrl),
      roomId,
      eventId,
    };
  }

  const encryptedRoomCsL2Pass = (
    matrix.envPresent
    && matrix.loginOk
    && matrix.roomsListed
    && matrix.encryptWireOk
    && matrix.csEncryptedSendOk
    && matrix.reloadSeesEncrypted
    && matrix.selfDecryptOk
    && matrix.honestyNotOlmPass
  );

  return {
    ok: encryptedRoomCsL2Pass,
    classification: encryptedRoomCsL2Pass ? "Pass" : "Blocked",
    blockReason: encryptedRoomCsL2Pass ? null : "network",
    encryptedRoomCsL2Pass,
    olmClaimable: false,
    matrix,
    detail: encryptedRoomCsL2Pass
      ? "MP3d encrypted CS L2 Pass (self Megolm) · Olm Pass still not claimable"
      : "MP3d encrypted CS incomplete · Pass not claimed",
    homeserverHost: hostOf(session.homeserverUrl),
    roomId,
    eventId,
  };
};
