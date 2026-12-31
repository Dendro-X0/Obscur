/**
 * MP3j — live keys/upload + keys/query (token-only · single device).
 * ≠ Olm Pass · ≠ dual_login · ≠ invent MP3f live Pass.
 */

import { createVodozemacMatrixCryptoPorts } from "./crypto";
import { pickFirstQueriedDevice } from "./crypto/matrix-keys-query";
import {
  matrixQueryKeys,
  matrixUploadKeys,
  matrixWhoami,
  type MatrixClientSession,
} from "./matrix-cs-client";

export type Mp3jLiveKeysEnv = Readonly<{
  homeserverUrl: string;
  userId: string;
  accessToken: string | null;
}>;

export type Mp3jLiveKeysMatrix = {
  envPresent: boolean;
  sessionReady: boolean;
  uploadOk: boolean;
  /** True when OTK collision forced device_keys-only retry (HS retained prior OTKs). */
  otkUploadSkipped: boolean;
  queryOk: boolean;
  selfDeviceFound: boolean;
  curve25519Present: boolean;
  honestyNotOlmPass: true;
};

export type Mp3jLiveKeysSoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "Blocked";
  blockReason: "operator" | "network" | null;
  keysUploadQueryL2Pass: boolean;
  olmClaimable: false;
  matrix: Mp3jLiveKeysMatrix;
  detail: string;
  homeserverHost: string | null;
  deviceId: string | null;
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

export const readMp3jLiveKeysEnv = (): Mp3jLiveKeysEnv => ({
  homeserverUrl: readEnv("OBSCUR_MATRIX_HS_URL") ?? "",
  userId: readEnv("OBSCUR_MATRIX_USER") ?? "",
  accessToken: readEnv("OBSCUR_MATRIX_ACCESS_TOKEN"),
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

const emptyMatrix = (): Mp3jLiveKeysMatrix => ({
  envPresent: false,
  sessionReady: false,
  uploadOk: false,
  otkUploadSkipped: false,
  queryOk: false,
  selfDeviceFound: false,
  curve25519Present: false,
  honestyNotOlmPass: true,
});

const isOtkAlreadyExistsError = (error: unknown): boolean => {
  const msg = error instanceof Error ? error.message : String(error);
  return /already exists/i.test(msg) && /one time key|signed_curve25519/i.test(msg);
};

const blocked = (
  matrix: Mp3jLiveKeysMatrix,
  params: Readonly<{
    blockReason: "operator" | "network";
    detail: string;
    homeserverHost: string | null;
    deviceId: string | null;
  }>,
): Mp3jLiveKeysSoakResult => ({
  ok: false,
  classification: "Blocked",
  blockReason: params.blockReason,
  keysUploadQueryL2Pass: false,
  olmClaimable: false,
  matrix,
  detail: params.detail,
  homeserverHost: params.homeserverHost,
  deviceId: params.deviceId,
});

export const runMp3jLiveKeysUploadQuerySoak = async (
  env: Mp3jLiveKeysEnv = readMp3jLiveKeysEnv(),
  fetchImpl: typeof fetch = fetchWithDeadline,
): Promise<Mp3jLiveKeysSoakResult> => {
  const matrix = emptyMatrix();
  const hasToken = Boolean(env.accessToken && env.homeserverUrl);
  matrix.envPresent = hasToken;

  if (!matrix.envPresent) {
    return blocked(matrix, {
      blockReason: "operator",
      detail: "Missing OBSCUR_MATRIX_HS_URL + ACCESS_TOKEN · dual_login not required for MP3j",
      homeserverHost: null,
      deviceId: null,
    });
  }

  let session: MatrixClientSession;
  try {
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
    matrix.sessionReady = Boolean(session.accessToken && session.userId && session.deviceId);
  } catch (error) {
    return blocked(matrix, {
      blockReason: "network",
      detail: `whoami failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(env.homeserverUrl),
      deviceId: null,
    });
  }

  if (!matrix.sessionReady || !session!.deviceId) {
    return blocked(matrix, {
      blockReason: "network",
      detail: "Session missing device id",
      homeserverHost: hostOf(session!.homeserverUrl),
      deviceId: null,
    });
  }

  const ports = createVodozemacMatrixCryptoPorts({
    profileId: `mp3j-${session.deviceId}`,
    deviceId: session.deviceId,
  });
  await ports.ensureDeviceKeys();

  const payload = await ports.buildKeysUploadPayload({ userId: session.userId });
  if (!payload) {
    return blocked(matrix, {
      blockReason: "network",
      detail: "buildKeysUploadPayload failed",
      homeserverHost: hostOf(session.homeserverUrl),
      deviceId: session.deviceId,
    });
  }

  try {
    try {
      await matrixUploadKeys(session, {
        deviceKeys: payload.device_keys,
        oneTimeKeys: payload.one_time_keys,
        fetchImpl,
      });
      await ports.markKeysPublished();
    } catch (error) {
      // Vitest lab accounts regenerate the same OTK ids; HS rejects replace. Device keys still publish.
      if (!isOtkAlreadyExistsError(error)) {
        throw error;
      }
      await matrixUploadKeys(session, {
        deviceKeys: payload.device_keys,
        oneTimeKeys: {},
        fetchImpl,
      });
      matrix.otkUploadSkipped = true;
    }
    matrix.uploadOk = true;
  } catch (error) {
    return blocked(matrix, {
      blockReason: "network",
      detail: `keys/upload failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(session.homeserverUrl),
      deviceId: session.deviceId,
    });
  }

  try {
    const queried = await matrixQueryKeys(session, {
      deviceKeys: { [session.userId]: [] },
      fetchImpl,
    });
    matrix.queryOk = true;
    const self = pickFirstQueriedDevice(queried.deviceKeys, session.userId);
    matrix.selfDeviceFound = Boolean(self && self.deviceId === session.deviceId);
    matrix.curve25519Present = Boolean(self && self.curve25519.length > 0);
    if (!matrix.selfDeviceFound || !matrix.curve25519Present) {
      return blocked(matrix, {
        blockReason: "network",
        detail: "keys/query did not return this device with curve25519",
        homeserverHost: hostOf(session.homeserverUrl),
        deviceId: session.deviceId,
      });
    }
  } catch (error) {
    return blocked(matrix, {
      blockReason: "network",
      detail: `keys/query failed: ${error instanceof Error ? error.message : String(error)}`,
      homeserverHost: hostOf(session.homeserverUrl),
      deviceId: session.deviceId,
    });
  }

  return {
    ok: true,
    classification: "Pass",
    blockReason: null,
    keysUploadQueryL2Pass: true,
    olmClaimable: false,
    matrix,
    detail: "Live keys/upload + keys/query self device · Olm Pass not claimed · dual_login not required",
    homeserverHost: hostOf(session.homeserverUrl),
    deviceId: session.deviceId,
  };
};
