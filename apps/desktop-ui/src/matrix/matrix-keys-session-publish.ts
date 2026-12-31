/**
 * MP3k — publish device keys for a remaster Matrix session (upload + query self).
 * Reuses MP3j honesty · ≠ Olm Pass · ≠ dual_login.
 */

import { createVodozemacMatrixCryptoPorts } from "./crypto";
import { pickFirstQueriedDevice } from "./crypto/matrix-keys-query";
import {
  matrixQueryKeys,
  matrixUploadKeys,
  type MatrixClientSession,
} from "./matrix-cs-client";
import type { MatrixCryptoPorts } from "./crypto/matrix-crypto-ports";
import type { MatrixSession } from "./matrix-session";

export type MatrixKeysPublishResult = Readonly<{
  ok: boolean;
  uploadOk: boolean;
  otkUploadSkipped: boolean;
  queryOk: boolean;
  selfDeviceFound: boolean;
  curve25519Present: boolean;
  detail: string;
  deviceId: string | null;
}>;

const isOtkAlreadyExistsError = (error: unknown): boolean => {
  const msg = error instanceof Error ? error.message : String(error);
  return /already exists/i.test(msg) && /one time key|signed_curve25519/i.test(msg);
};

const toClientSession = (session: MatrixSession): MatrixClientSession => ({
  homeserverUrl: session.homeserverUrl,
  userId: session.userId,
  accessToken: session.accessToken,
  deviceId: session.deviceId,
});

export const publishMatrixSessionDeviceKeys = async (
  params: Readonly<{
    session: MatrixSession;
    profileId: string;
    fetchImpl?: typeof fetch;
    /** Retained for callers; publish always rebinds device_id to session (wasm tip). */
    crypto?: MatrixCryptoPorts;
  }>,
): Promise<MatrixKeysPublishResult> => {
  const session = params.session;
  const deviceId = session.deviceId?.trim() || null;
  if (!deviceId) {
    return {
      ok: false,
      uploadOk: false,
      otkUploadSkipped: false,
      queryOk: false,
      selfDeviceFound: false,
      curve25519Present: false,
      detail: "Missing device id — keys publish skipped",
      deviceId: null,
    };
  }

  const profileId = params.profileId.trim() || "default";
  // Always bind Matrix device_id to the authenticated session. Remaster crypto may
  // have been constructed pre-login with a placeholder id (M_BAD_JSON on upload).
  // Same profileId → same vodozemac account pickle as remaster product path.
  const ports = createVodozemacMatrixCryptoPorts({
    profileId,
    deviceId,
  });

  try {
    await ports.ensureDeviceKeys();
    const payload = await ports.buildKeysUploadPayload({ userId: session.userId });
    if (!payload) {
      return {
        ok: false,
        uploadOk: false,
        otkUploadSkipped: false,
        queryOk: false,
        selfDeviceFound: false,
        curve25519Present: false,
        detail: "buildKeysUploadPayload failed",
        deviceId,
      };
    }

    const client = toClientSession(session);
    let otkUploadSkipped = false;
    try {
      await matrixUploadKeys(client, {
        deviceKeys: payload.device_keys,
        oneTimeKeys: payload.one_time_keys,
        fetchImpl: params.fetchImpl,
      });
      await ports.markKeysPublished();
    } catch (error) {
      if (!isOtkAlreadyExistsError(error)) {
        throw error;
      }
      await matrixUploadKeys(client, {
        deviceKeys: payload.device_keys,
        oneTimeKeys: {},
        fetchImpl: params.fetchImpl,
      });
      otkUploadSkipped = true;
    }

    const queried = await matrixQueryKeys(client, {
      deviceKeys: { [session.userId]: [] },
      fetchImpl: params.fetchImpl,
    });
    const self = pickFirstQueriedDevice(queried.deviceKeys, session.userId);
    const selfDeviceFound = Boolean(self && self.deviceId === deviceId);
    const curve25519Present = Boolean(self && self.curve25519.length > 0);
    const ok = selfDeviceFound && curve25519Present;
    return {
      ok,
      uploadOk: true,
      otkUploadSkipped,
      queryOk: true,
      selfDeviceFound,
      curve25519Present,
      detail: ok
        ? (otkUploadSkipped
          ? "Device keys published · OTK skipped (HS collision) · query ok · ≠ Olm Pass"
          : "Device keys published · query ok · ≠ Olm Pass")
        : "Upload ok · query did not return this device curve25519",
      deviceId,
    };
  } catch (error) {
    return {
      ok: false,
      uploadOk: false,
      otkUploadSkipped: false,
      queryOk: false,
      selfDeviceFound: false,
      curve25519Present: false,
      detail: `Keys publish failed: ${error instanceof Error ? error.message : String(error)}`,
      deviceId,
    };
  }
};
