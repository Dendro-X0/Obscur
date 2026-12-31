/**
 * MP3g — build signed /keys/upload payload from a vodozemac Account.
 * ≠ Olm Pass · ≠ cross-signing.
 */

import type { Account } from "@kinsh/vodozemac-wasm";
import { matrixCanonicalJson } from "./matrix-canonical-json";
import { parseJsonObject } from "./vodozemac-engine";

export const MATRIX_OLM_ALGORITHM = "m.olm.v1.curve25519-aes-sha2";
export const MATRIX_MEGOLM_ALGORITHM_KEY = "m.megolm.v1.aes-sha2";

export type MatrixKeysUploadPayload = Readonly<{
  device_keys: Readonly<Record<string, unknown>>;
  one_time_keys: Readonly<Record<string, Readonly<Record<string, unknown>>>>;
}>;

export type MatrixClaimedOtk = Readonly<{
  key: string;
  /** Full claim map entry id e.g. signed_curve25519:AAAA */
  keyId: string;
}>;

const ed25519Of = (account: Account): string => {
  const keys = parseJsonObject(account.identityKeys());
  return typeof keys.ed25519 === "string" ? keys.ed25519 : "";
};

const curve25519Of = (account: Account): string => {
  const keys = parseJsonObject(account.identityKeys());
  return typeof keys.curve25519 === "string" ? keys.curve25519 : "";
};

const signObject = (
  account: Account,
  userId: string,
  deviceId: string,
  object: Record<string, unknown>,
): Record<string, unknown> => {
  const canonical = matrixCanonicalJson(object);
  const signature = account.sign(canonical);
  return {
    ...object,
    signatures: {
      [userId]: {
        [`ed25519:${deviceId}`]: signature,
      },
    },
  };
};

/**
 * Build device_keys + signed_curve25519 one_time_keys for /keys/upload.
 * Caller should persist pickle + call markKeysAsPublished after successful upload.
 */
export const buildMatrixKeysUploadPayload = (params: Readonly<{
  account: Account;
  userId: string;
  deviceId: string;
}>): MatrixKeysUploadPayload | null => {
  const userId = params.userId.trim();
  const deviceId = params.deviceId.trim();
  if (!userId || !deviceId) {
    return null;
  }
  const curve = curve25519Of(params.account);
  const ed = ed25519Of(params.account);
  if (!curve || !ed) {
    return null;
  }

  const deviceKeysUnsigned: Record<string, unknown> = {
    user_id: userId,
    device_id: deviceId,
    algorithms: [MATRIX_OLM_ALGORITHM, MATRIX_MEGOLM_ALGORITHM_KEY],
    keys: {
      [`curve25519:${deviceId}`]: curve,
      [`ed25519:${deviceId}`]: ed,
    },
  };
  const device_keys = signObject(params.account, userId, deviceId, deviceKeysUnsigned);

  let otkMap = parseJsonObject(params.account.oneTimeKeys()).curve25519;
  if (!otkMap || typeof otkMap !== "object" || Array.isArray(otkMap)) {
    params.account.generateOneTimeKeys(5);
    otkMap = parseJsonObject(params.account.oneTimeKeys()).curve25519;
  }
  if (!otkMap || typeof otkMap !== "object" || Array.isArray(otkMap)) {
    return null;
  }

  const one_time_keys: Record<string, Record<string, unknown>> = {};
  for (const [entryId, key] of Object.entries(otkMap as Record<string, unknown>)) {
    if (typeof key !== "string" || !key) {
      continue;
    }
    const unsigned: Record<string, unknown> = { key };
    one_time_keys[`signed_curve25519:${entryId}`] = signObject(
      params.account,
      userId,
      deviceId,
      unsigned,
    );
  }
  if (Object.keys(one_time_keys).length === 0) {
    return null;
  }

  return { device_keys, one_time_keys };
};

/** Pick first claimed signed_curve25519 key from /keys/claim response one_time_keys map. */
export const pickClaimedCurve25519Otk = (
  oneTimeKeys: unknown,
  theirUserId: string,
  theirDeviceId: string,
): MatrixClaimedOtk | null => {
  if (!oneTimeKeys || typeof oneTimeKeys !== "object" || Array.isArray(oneTimeKeys)) {
    return null;
  }
  const byUser = (oneTimeKeys as Record<string, unknown>)[theirUserId.trim()];
  if (!byUser || typeof byUser !== "object" || Array.isArray(byUser)) {
    return null;
  }
  const byDevice = (byUser as Record<string, unknown>)[theirDeviceId.trim()];
  if (!byDevice || typeof byDevice !== "object" || Array.isArray(byDevice)) {
    return null;
  }
  for (const [keyId, entry] of Object.entries(byDevice as Record<string, unknown>)) {
    if (!keyId.startsWith("signed_curve25519:") && !keyId.startsWith("curve25519:")) {
      continue;
    }
    if (typeof entry === "string" && entry.trim()) {
      return { keyId, key: entry.trim() };
    }
    if (entry && typeof entry === "object" && !Array.isArray(entry)) {
      const key = (entry as Record<string, unknown>).key;
      if (typeof key === "string" && key.trim()) {
        return { keyId, key: key.trim() };
      }
    }
  }
  return null;
};
