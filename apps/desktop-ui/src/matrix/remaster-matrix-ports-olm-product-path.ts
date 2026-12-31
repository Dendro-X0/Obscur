/**
 * Olm product path tip — remaster Matrix ports with vodozemac crypto wired.
 * ≠ Olm Pass · olmClaimable stays false.
 */

import { createVodozemacMatrixCryptoPorts } from "./crypto";
import { createMatrixPorts, type CreateMatrixPortsParams, type MatrixPorts } from "./matrix-ports";

export type CreateRemasterMatrixPortsParams = Readonly<{
  profileId: string;
  fetchImpl?: typeof fetch;
  deviceId?: string;
  encryptedRoomIds?: ReadonlyArray<string>;
}>;

/** Remaster Settings / PrivateTrust Matrix carrier — vodozemac path · ≠ Olm Pass. */
export const createRemasterMatrixPorts = (
  params: CreateRemasterMatrixPortsParams,
): MatrixPorts => {
  const profileId = params.profileId.trim() || "default";
  const crypto = createVodozemacMatrixCryptoPorts({
    profileId,
    deviceId: params.deviceId,
    encryptedRoomIds: params.encryptedRoomIds,
  });
  const portParams: CreateMatrixPortsParams = {
    profileId,
    crypto,
    ...(params.fetchImpl ? { fetchImpl: params.fetchImpl } : {}),
  };
  return createMatrixPorts(portParams);
};
