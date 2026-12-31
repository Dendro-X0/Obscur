/**
 * K65 — native TransportStore via HostEnginePort + transport builders.
 * Soft L3 invent / live mesh Pass / Tor Verified not claimed.
 */

import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  buildTransportListConfiguredRelayUrlsRequest,
  buildTransportListRelayCheckpointsRequest,
  buildTransportPublishRelayEventRequest,
  buildTransportUpsertRelayCheckpointRequest,
  isTransportPublishRelayEventResult,
} from "@obscur/engine-contracts";
import type {
  TransportStoreCheckpointRow,
  TransportStorePorts,
  TransportStorePublishParams,
  TransportStorePublishResult,
  TransportStoreUpsertCheckpointParams,
} from "./transport-store-ports";

type CheckpointWire = Readonly<{
  relay_url?: unknown;
  last_event_at?: unknown;
}>;

const mapCheckpoint = (row: CheckpointWire): TransportStoreCheckpointRow | null => {
  const relayUrl = typeof row.relay_url === "string" ? row.relay_url.trim() : "";
  if (!relayUrl) {
    return null;
  }
  return {
    relayUrl,
    lastEventAt: typeof row.last_event_at === "number" ? row.last_event_at : 0,
  };
};

const mapPublishResult = (data: unknown): TransportStorePublishResult => {
  if (!isTransportPublishRelayEventResult(data)) {
    return {
      success: false,
      successCount: 0,
      totalRelays: 0,
      quorumRequired: 0,
      metQuorum: false,
      results: [],
      failures: [],
      overallError: "invalid_publish_result",
    };
  }
  return {
    success: data.success,
    successCount: data.successCount,
    totalRelays: data.totalRelays,
    quorumRequired: data.quorumRequired,
    metQuorum: data.metQuorum,
    results: data.results.map((row) => ({
      relayUrl: row.relayUrl,
      success: row.success,
      ...(row.error !== undefined ? { error: row.error } : {}),
      ...(row.latency !== undefined ? { latency: row.latency } : {}),
    })),
    failures: data.failures.map((row) => ({
      relayUrl: row.relayUrl,
      success: row.success,
      ...(row.error !== undefined ? { error: row.error } : {}),
      ...(row.latency !== undefined ? { latency: row.latency } : {}),
    })),
    ...(data.overallError !== undefined ? { overallError: data.overallError } : {}),
    ...(data.correlationId !== undefined ? { correlationId: data.correlationId } : {}),
    ...(data.carrier !== undefined ? { carrier: data.carrier } : {}),
  };
};

export const createNativeTransportStorePorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
}>): TransportStorePorts => {
  const profileId = params.profileId.trim() || "default";

  return {
    listConfiguredRelayUrls: async () => {
      const result = await params.host.invoke(
        buildTransportListConfiguredRelayUrlsRequest({
          profileId,
          windowLabel: params.windowLabel,
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage
            ?? result.errorCode
            ?? "transport.listConfiguredRelayUrls failed",
        );
      }
      const rows = Array.isArray(result.data) ? result.data : [];
      return rows
        .filter((row): row is string => typeof row === "string")
        .map((row) => row.trim())
        .filter((row) => row.length > 0);
    },

    listRelayCheckpoints: async () => {
      const result = await params.host.invoke(
        buildTransportListRelayCheckpointsRequest({
          profileId,
          windowLabel: params.windowLabel,
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage
            ?? result.errorCode
            ?? "transport.listRelayCheckpoints failed",
        );
      }
      const rows = Array.isArray(result.data) ? (result.data as CheckpointWire[]) : [];
      return rows
        .map(mapCheckpoint)
        .filter((row): row is TransportStoreCheckpointRow => row !== null);
    },

    upsertRelayCheckpoint: async (row: TransportStoreUpsertCheckpointParams) => {
      const relayUrl = row.relayUrl.trim();
      if (!relayUrl) {
        throw new Error("relay_url_required");
      }
      const result = await params.host.invoke(
        buildTransportUpsertRelayCheckpointRequest({
          profileId,
          windowLabel: params.windowLabel,
          payload: {
            profile_id: profileId,
            relay_url: relayUrl,
            last_event_at: row.lastEventAt,
          },
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage
            ?? result.errorCode
            ?? "transport.upsertRelayCheckpoint failed",
        );
      }
    },

    publishRelayEvent: async (publish: TransportStorePublishParams) => {
      const relayUrls = publish.relayUrls
        .map((url) => url.trim())
        .filter((url) => url.length > 0);
      if (relayUrls.length === 0) {
        throw new Error("relay_urls_required");
      }
      const payload = publish.payload;
      if (!payload.trim()) {
        throw new Error("payload_required");
      }
      const result = await params.host.invoke(
        buildTransportPublishRelayEventRequest({
          profileId,
          windowLabel: params.windowLabel,
          payload: {
            relayUrls,
            payload,
            ...(publish.correlationId !== undefined
              ? { correlationId: publish.correlationId }
              : {}),
            ...(publish.carrier !== undefined ? { carrier: publish.carrier } : {}),
            ...(publish.bearerToken !== undefined
              ? { bearerToken: publish.bearerToken }
              : {}),
          },
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage
            ?? result.errorCode
            ?? "transport.publishRelayEvent failed",
        );
      }
      return mapPublishResult(result.data);
    },
  };
};
