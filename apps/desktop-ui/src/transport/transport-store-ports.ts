/**
 * K65 — remaster transport store ports (configured relays · checkpoints · publish).
 * HostEnginePort only · ≠ Soft L3 invent · ≠ live mesh Pass · ≠ Tor Verified.
 * Covers TRANSPORT_ENGINE_METHODS catalog for U1 face ownership.
 */

export type TransportStoreCheckpointRow = Readonly<{
  relayUrl: string;
  lastEventAt: number;
}>;

export type TransportStoreUpsertCheckpointParams = Readonly<{
  relayUrl: string;
  lastEventAt: number;
}>;

export type TransportStorePublishParams = Readonly<{
  relayUrls: ReadonlyArray<string>;
  payload: string;
  correlationId?: string;
  carrier?: "nostr" | "private_dc" | "privateDc" | "matrix";
  bearerToken?: string;
}>;

export type TransportStorePublishRelayResult = Readonly<{
  relayUrl: string;
  success: boolean;
  error?: string;
  latency?: number;
}>;

export type TransportStorePublishResult = Readonly<{
  success: boolean;
  successCount: number;
  totalRelays: number;
  quorumRequired: number;
  metQuorum: boolean;
  results: ReadonlyArray<TransportStorePublishRelayResult>;
  failures: ReadonlyArray<TransportStorePublishRelayResult>;
  overallError?: string;
  correlationId?: string;
  carrier?: "nostr" | "private_dc" | "matrix";
}>;

export type TransportStorePorts = Readonly<{
  listConfiguredRelayUrls: () => Promise<ReadonlyArray<string>>;
  listRelayCheckpoints: () => Promise<ReadonlyArray<TransportStoreCheckpointRow>>;
  upsertRelayCheckpoint: (params: TransportStoreUpsertCheckpointParams) => Promise<void>;
  publishRelayEvent: (params: TransportStorePublishParams) => Promise<TransportStorePublishResult>;
}>;
