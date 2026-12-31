import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  createNativeTransportStorePorts,
  type TransportStorePorts,
} from "../transport";
import type { ConfiguredRelayUrlsPorts } from "./configured-relay-urls-ports";

/**
 * R21 / K65 — native configured relays via TransportStorePorts (K10d).
 * Soft L3 Fixed / live mesh Pass not claimed.
 */

export const createNativeConfiguredRelayUrlsPorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
  /** K65 — optional injected TransportStore (tests / composition). */
  transportStore?: Pick<TransportStorePorts, "listConfiguredRelayUrls">;
}>): ConfiguredRelayUrlsPorts => {
  const store = params.transportStore ?? createNativeTransportStorePorts({
    host: params.host,
    profileId: params.profileId,
    windowLabel: params.windowLabel,
  });

  return {
    listConfigured: async () => store.listConfiguredRelayUrls(),
  };
};
