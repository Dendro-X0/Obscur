/**
 * MP3i — parse /keys/query device_keys map.
 * ≠ Olm Pass · ≠ cross-signing.
 */

export type MatrixQueriedDevice = Readonly<{
  userId: string;
  deviceId: string;
  curve25519: string;
  ed25519: string | null;
}>;

/**
 * List devices for a user from a /keys/query `device_keys` response body.
 * Skips entries missing curve25519 identity.
 */
export const pickQueriedDevices = (
  deviceKeys: unknown,
  userId: string,
): ReadonlyArray<MatrixQueriedDevice> => {
  const uid = userId.trim();
  if (!uid || !deviceKeys || typeof deviceKeys !== "object" || Array.isArray(deviceKeys)) {
    return [];
  }
  const byUser = (deviceKeys as Record<string, unknown>)[uid];
  if (!byUser || typeof byUser !== "object" || Array.isArray(byUser)) {
    return [];
  }
  const out: MatrixQueriedDevice[] = [];
  for (const [deviceId, entry] of Object.entries(byUser as Record<string, unknown>)) {
    if (!deviceId.trim() || !entry || typeof entry !== "object" || Array.isArray(entry)) {
      continue;
    }
    const keys = (entry as Record<string, unknown>).keys;
    if (!keys || typeof keys !== "object" || Array.isArray(keys)) {
      continue;
    }
    const keyMap = keys as Record<string, unknown>;
    const curveKey = `curve25519:${deviceId}`;
    const edKey = `ed25519:${deviceId}`;
    const curve25519 = typeof keyMap[curveKey] === "string" ? keyMap[curveKey].trim() : "";
    if (!curve25519) {
      continue;
    }
    const ed25519 = typeof keyMap[edKey] === "string" ? keyMap[edKey].trim() : "";
    out.push({
      userId: uid,
      deviceId,
      curve25519,
      ed25519: ed25519 || null,
    });
  }
  return out;
};

/** First queried device with a curve25519 identity, or null. */
export const pickFirstQueriedDevice = (
  deviceKeys: unknown,
  userId: string,
): MatrixQueriedDevice | null => {
  const list = pickQueriedDevices(deviceKeys, userId);
  return list[0] ?? null;
};
