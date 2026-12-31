import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  createNativeTransportStorePorts,
  type TransportStorePorts,
} from "../transport";
import type { RelayCheckpointRow, RelayCheckpointsPorts } from "./relay-checkpoints-ports";

/**
 * R22 / K65 — native relay checkpoints via TransportStorePorts (K11).
 * Soft L3 Fixed / live mesh Pass not claimed.
 */

export const createNativeRelayCheckpointsPorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
  /** K65 — optional injected TransportStore (tests / composition). */
  transportStore?: Pick<TransportStorePorts, "listRelayCheckpoints">;
}>): RelayCheckpointsPorts => {
  const store = params.transportStore ?? createNativeTransportStorePorts({
    host: params.host,
    profileId: params.profileId,
    windowLabel: params.windowLabel,
  });

  return {
    listCheckpoints: async () => {
      const rows = await store.listRelayCheckpoints();
      return rows.map((row): RelayCheckpointRow => ({
        relayUrl: row.relayUrl,
        lastEventAt: row.lastEventAt,
      }));
    },
  };
};
