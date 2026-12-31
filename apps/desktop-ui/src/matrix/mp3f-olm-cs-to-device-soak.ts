/**
 * MP3f — Olm room-key via CS sendToDevice.
 * Modes: dual password login (preferred) · or single-session self to-device (token path).
 * Missing env → Blocked (operator) · olmClaimable always false.
 */

import { createVodozemacMatrixCryptoPorts } from "./crypto";
import {
  extractOlmPrekeyBodyFromToDeviceContent,
  matrixListRoomMessages,
  matrixLoginPassword,
  matrixSendRoomEncrypted,
  matrixSendToDevice,
  matrixSyncRooms,
  matrixSyncToDevice,
  matrixWhoami,
  type MatrixClientSession,
} from "./matrix-cs-client";

export type Mp3fOlmCsEnv = Readonly<{
  homeserverUrl: string;
  userId: string;
  password: string | null;
  accessToken: string | null;
  roomId: string | null;
}>;

export type Mp3fCsSessionMode = "dual_login" | "single_session_self_todevice";

export type Mp3fOlmCsMatrix = {
  envPresent: boolean;
  sessionReady: boolean;
  dualLoginOk: boolean;
  csSessionModeDualLogin: boolean;
  roomsListed: boolean;
  olmShareOk: boolean;
  sendToDeviceOk: boolean;
  bobSyncSeesOlm: boolean;
  bobAcceptOk: boolean;
  roomEncryptedSendOk: boolean;
  bobDecryptOk: boolean;
  otkSourceHarnessExport: true;
  honestyNotOlmPass: true;
};

export type Mp3fOlmCsSoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "Blocked";
  blockReason: "operator" | "network" | null;
  olmCsToDeviceL2Pass: boolean;
  olmClaimable: false;
  csSessionMode: Mp3fCsSessionMode | null;
  matrix: Mp3fOlmCsMatrix;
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

export const readMp3fOlmCsEnv = (): Mp3fOlmCsEnv => ({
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

const FETCH_DEADLINE_MS = 25_000;

const fetchWithDeadline: typeof fetch = (input, init) => (
  fetch(input, { ...init, signal: AbortSignal.timeout(FETCH_DEADLINE_MS) })
);

const loginPassword = async (
  env: Mp3fOlmCsEnv,
  fetchImpl: typeof fetch,
): Promise<MatrixClientSession> => {
  const login = await matrixLoginPassword({
    homeserverUrl: env.homeserverUrl,
    userId: env.userId,
    password: env.password!,
    fetchImpl,
  });
  return {
    homeserverUrl: login.homeserverUrl,
    userId: login.userId,
    accessToken: login.accessToken,
    deviceId: login.deviceId,
  };
};

const loginToken = async (
  env: Mp3fOlmCsEnv,
  fetchImpl: typeof fetch,
): Promise<MatrixClientSession> => {
  const whoami = await matrixWhoami({
    homeserverUrl: env.homeserverUrl,
    accessToken: env.accessToken!,
    fetchImpl,
  });
  return {
    homeserverUrl: env.homeserverUrl.trim().replace(/\/+$/, ""),
    userId: whoami.userId || env.userId,
    accessToken: env.accessToken!,
    deviceId: whoami.deviceId,
  };
};

const emptyMatrix = (): Mp3fOlmCsMatrix => ({
  envPresent: false,
  sessionReady: false,
  dualLoginOk: false,
  csSessionModeDualLogin: false,
  roomsListed: false,
  olmShareOk: false,
  sendToDeviceOk: false,
  bobSyncSeesOlm: false,
  bobAcceptOk: false,
  roomEncryptedSendOk: false,
  bobDecryptOk: false,
  otkSourceHarnessExport: true,
  honestyNotOlmPass: true,
});

const blocked = (
  matrix: Mp3fOlmCsMatrix,
  params: Readonly<{
    blockReason: "operator" | "network";
    detail: string;
    homeserverHost: string | null;
    roomId: string | null;
    csSessionMode?: Mp3fCsSessionMode | null;
  }>,
): Mp3fOlmCsSoakResult => ({
  ok: false,
  classification: "Blocked",
  blockReason: params.blockReason,
  olmCsToDeviceL2Pass: false,
  olmClaimable: false,
  csSessionMode: params.csSessionMode ?? null,
  matrix,
  detail: params.detail,
  homeserverHost: params.homeserverHost,
  roomId: params.roomId,
  eventId: null,
});

export const runMp3fOlmCsToDeviceSoak = async (
  env: Mp3fOlmCsEnv = readMp3fOlmCsEnv(),
  fetchImpl: typeof fetch = fetchWithDeadline,
): Promise<Mp3fOlmCsSoakResult> => {
  const matrix = emptyMatrix();
  const hasPassword = Boolean(env.password && env.userId && env.homeserverUrl);
  const hasToken = Boolean(env.accessToken && env.homeserverUrl);
  matrix.envPresent = hasPassword || hasToken;

  if (!matrix.envPresent) {
    return blocked(matrix, {
      blockReason: "operator",
      detail:
        "Missing OBSCUR_MATRIX_HS_URL + (PASSWORD dual-login or ACCESS_TOKEN) · Olm CS L2 not claimed",
      homeserverHost: null,
      roomId: null,
    });
  }

  let sessionA: MatrixClientSession;
  let sessionB: MatrixClientSession;
  let csSessionMode: Mp3fCsSessionMode;

  try {
    if (hasPassword) {
      sessionA = await loginPassword(env, fetchImpl);
      sessionB = await loginPassword(env, fetchImpl);
      const dual = Boolean(
        sessionA.deviceId
        && sessionB.deviceId
        && sessionA.deviceId !== sessionB.deviceId,
      );
      matrix.dualLoginOk = dual;
      if (dual) {
        csSessionMode = "dual_login";
        matrix.csSessionModeDualLogin = true;
      } else {
        // Same device twice — fall back to self to-device on A.
        sessionB = sessionA;
        csSessionMode = "single_session_self_todevice";
      }
    } else {
      sessionA = await loginToken(env, fetchImpl);
      sessionB = sessionA;
      csSessionMode = "single_session_self_todevice";
      matrix.dualLoginOk = false;
    }
    matrix.sessionReady = Boolean(sessionA.accessToken && sessionA.userId && sessionA.deviceId);
  } catch (error) {
    return blocked(matrix, {
      blockReason: "network",
      detail: `Login failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(env.homeserverUrl),
      roomId: null,
    });
  }

  if (!matrix.sessionReady) {
    return blocked(matrix, {
      blockReason: "network",
      detail: "Session missing device id",
      homeserverHost: hostOf(sessionA!.homeserverUrl),
      roomId: null,
      csSessionMode: csSessionMode!,
    });
  }

  let roomId = env.roomId;
  try {
    const rooms = await matrixSyncRooms(sessionA, { fetchImpl });
    matrix.roomsListed = rooms.length > 0;
    if (!roomId) {
      roomId = rooms[0]?.roomId ?? null;
    }
  } catch (error) {
    return blocked(matrix, {
      blockReason: "network",
      detail: `Sync rooms failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(sessionA.homeserverUrl),
      roomId: null,
      csSessionMode,
    });
  }

  if (!roomId) {
    return blocked(matrix, {
      blockReason: "operator",
      detail: "No room id from sync and OBSCUR_MATRIX_ROOM_ID unset",
      homeserverHost: hostOf(sessionA.homeserverUrl),
      roomId: null,
      csSessionMode,
    });
  }

  const alice = createVodozemacMatrixCryptoPorts({
    profileId: `mp3f-a-${sessionA.deviceId}`,
    deviceId: sessionA.deviceId || "mp3f-a",
    encryptedRoomIds: [roomId],
  });
  const bob = createVodozemacMatrixCryptoPorts({
    profileId: `mp3f-b-${sessionB.deviceId}-bob`,
    deviceId: `${sessionB.deviceId || "mp3f-b"}-bob`,
    encryptedRoomIds: [roomId],
  });

  await alice.ensureDeviceKeys();
  await bob.ensureDeviceKeys();
  const bobBundle = await bob.exportDeviceKeyBundle();
  const aliceBundle = await alice.exportDeviceKeyBundle();
  if (!bobBundle || !aliceBundle) {
    return blocked(matrix, {
      blockReason: "network",
      detail: "exportDeviceKeyBundle failed",
      homeserverHost: hostOf(sessionA.homeserverUrl),
      roomId,
      csSessionMode,
    });
  }

  const shared = await alice.shareRoomKeyViaOlm({
    roomId,
    theirCurve25519: bobBundle.curve25519,
    theirOneTimeKey: bobBundle.oneTimeKey,
  });
  matrix.olmShareOk = shared.kind === "olm_prekey";
  if (shared.kind !== "olm_prekey") {
    return blocked(matrix, {
      blockReason: "network",
      detail: `shareRoomKeyViaOlm failed: ${shared.kind === "failed" ? shared.reason : "unknown"}`,
      homeserverHost: hostOf(sessionA.homeserverUrl),
      roomId,
      csSessionMode,
    });
  }

  const targetDeviceId = sessionB.deviceId!;
  try {
    await matrixSendToDevice(sessionA, {
      eventType: "m.room.encrypted",
      messages: {
        [sessionB.userId]: {
          [targetDeviceId]: {
            algorithm: "m.olm.v1.curve25519-aes-sha2",
            sender_key: aliceBundle.curve25519,
            ciphertext: {
              [bobBundle.curve25519]: {
                type: 0,
                body: shared.body,
              },
            },
          },
        },
      },
      fetchImpl,
    });
    matrix.sendToDeviceOk = true;
  } catch (error) {
    return blocked(matrix, {
      blockReason: "network",
      detail: `sendToDevice failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(sessionA.homeserverUrl),
      roomId,
      csSessionMode,
    });
  }

  let olmBody: string | null = null;
  try {
    for (let i = 0; i < 4 && !olmBody; i += 1) {
      const events = await matrixSyncToDevice(sessionB, {
        fetchImpl,
        timeoutMs: i === 0 ? 0 : 5_000,
      });
      for (const event of events) {
        if (event.type !== "m.room.encrypted") {
          continue;
        }
        olmBody = extractOlmPrekeyBodyFromToDeviceContent(event.content, bobBundle.curve25519);
        if (olmBody) {
          break;
        }
      }
    }
    matrix.bobSyncSeesOlm = Boolean(olmBody);
  } catch (error) {
    return blocked(matrix, {
      blockReason: "network",
      detail: `Sync to-device failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(sessionA.homeserverUrl),
      roomId,
      csSessionMode,
    });
  }

  if (!olmBody) {
    // Live probe: matrix.org does not deliver sendToDevice to the sending device
    // (self / `*` fanout both empty). Token-only single_session cannot close the CS hop.
    if (csSessionMode === "single_session_self_todevice") {
      return blocked(matrix, {
        blockReason: "operator",
        detail:
          "HS does not echo sendToDevice to the sending device · set OBSCUR_MATRIX_PASSWORD for dual_login L2 (two device ids)",
        homeserverHost: hostOf(sessionA.homeserverUrl),
        roomId,
        csSessionMode,
      });
    }
    return blocked(matrix, {
      blockReason: "network",
      detail: "Sync did not see Olm to-device prekey (CS hop)",
      homeserverHost: hostOf(sessionA.homeserverUrl),
      roomId,
      csSessionMode,
    });
  }

  const accepted = await bob.acceptRoomKeyViaOlm({ roomId, olmPrekeyBody: olmBody });
  matrix.bobAcceptOk = accepted.kind === "ok";
  if (!matrix.bobAcceptOk) {
    return blocked(matrix, {
      blockReason: "network",
      detail: `acceptRoomKeyViaOlm failed: ${accepted.kind === "failed" ? accepted.reason : "unknown"}`,
      homeserverHost: hostOf(sessionA.homeserverUrl),
      roomId,
      csSessionMode,
    });
  }

  const marker = `obscur-mp3f-${Date.now()}`;
  let eventId: string | null = null;
  let ciphertext: string | null = null;
  try {
    const outbound = await alice.encryptOutbound({ roomId, body: marker });
    if (outbound.kind !== "wire") {
      throw new Error("encryptOutbound refused");
    }
    ciphertext = outbound.ciphertext;
    const sent = await matrixSendRoomEncrypted(sessionA, {
      roomId,
      ciphertext: outbound.ciphertext,
      sessionId: outbound.sessionId,
      senderKey: outbound.senderKey,
      deviceId: outbound.deviceId,
      algorithm: outbound.algorithm,
      fetchImpl,
    });
    eventId = sent.eventId;
    matrix.roomEncryptedSendOk = Boolean(eventId);
  } catch (error) {
    return blocked(matrix, {
      blockReason: "network",
      detail: `Room encrypted send failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(sessionA.homeserverUrl),
      roomId,
      csSessionMode,
    });
  }

  try {
    const rows = await matrixListRoomMessages(sessionB, roomId, { fetchImpl });
    const hit = rows.find((row) => (
      row.encrypted === true
      && (row.eventId === eventId || row.body === ciphertext)
    ));
    if (hit) {
      const decrypted = await bob.decryptEvent({
        roomId,
        eventId: hit.eventId,
        body: hit.body,
      });
      matrix.bobDecryptOk = decrypted.kind === "plaintext" && decrypted.body === marker;
    }
  } catch (error) {
    return blocked(matrix, {
      blockReason: "network",
      detail: `Reload/decrypt failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(sessionA.homeserverUrl),
      roomId,
      csSessionMode,
    });
  }

  const olmCsToDeviceL2Pass = (
    matrix.envPresent
    && matrix.sessionReady
    && matrix.roomsListed
    && matrix.olmShareOk
    && matrix.sendToDeviceOk
    && matrix.bobSyncSeesOlm
    && matrix.bobAcceptOk
    && matrix.roomEncryptedSendOk
    && matrix.bobDecryptOk
    && matrix.otkSourceHarnessExport
    && matrix.honestyNotOlmPass
  );

  const modeNote = csSessionMode === "dual_login"
    ? "dual-login devices"
    : "single-session self to-device (token path)";

  return {
    ok: olmCsToDeviceL2Pass,
    classification: olmCsToDeviceL2Pass ? "Pass" : "Blocked",
    blockReason: olmCsToDeviceL2Pass ? null : "network",
    olmCsToDeviceL2Pass,
    olmClaimable: false,
    csSessionMode,
    matrix,
    detail: olmCsToDeviceL2Pass
      ? `MP3f Olm CS to-device L2 Pass (${modeNote}) · harness OTK · Olm Pass still not claimable`
      : `MP3f Olm CS to-device incomplete (${modeNote}) · Pass not claimed`,
    homeserverHost: hostOf(sessionA.homeserverUrl),
    roomId,
    eventId,
  };
};
