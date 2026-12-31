/**
 * K64 — native PersistenceStore via HostEnginePort + persistence builders.
 * Soft L3 invent / productionDhtPass / Continuity invent not claimed.
 */

import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  buildPersistenceDeleteAllVaultMediaIndexRequest,
  buildPersistenceDeleteVaultMediaIndexRequest,
  buildPersistenceListCallRecordsRequest,
  buildPersistenceListVaultMediaIndexRequest,
  buildPersistenceSearchMessagesRequest,
  buildPersistenceUpsertCallRecordRequest,
  buildPersistenceUpsertVaultMediaIndexRequest,
  buildPersistenceWipeProfileLocalDataRequest,
} from "@obscur/engine-contracts";
import type {
  PersistenceStoreCallRow,
  PersistenceStoreCallUpsertParams,
  PersistenceStorePorts,
  PersistenceStoreSearchHit,
  PersistenceStoreVaultRow,
  PersistenceStoreVaultUpsertParams,
  PersistenceStoreWipeReport,
} from "./persistence-store-ports";

type SearchWire = Readonly<{
  source?: unknown;
  event_id?: unknown;
  scope_id?: unknown;
  sender_pubkey?: unknown;
  plaintext?: unknown;
  created_at?: unknown;
  rank?: unknown;
}>;

type VaultWire = Readonly<{
  remote_url?: unknown;
  file_name?: unknown;
  content_type?: unknown;
  size_bytes?: unknown;
  saved_at_unix_ms?: unknown;
  relative_path?: unknown;
}>;

type CallWire = Readonly<{
  call_id?: unknown;
  peer_pubkey?: unknown;
  initiated_by?: unknown;
  status?: unknown;
  started_at?: unknown;
  ended_at?: unknown;
  duration_ms?: unknown;
}>;

type WipeWire = Readonly<{
  profile_id?: unknown;
  rows_deleted?: unknown;
  profile_row_deleted?: unknown;
}>;

const mapSearchHit = (row: SearchWire): PersistenceStoreSearchHit | null => {
  const eventId = typeof row.event_id === "string" ? row.event_id.trim() : "";
  if (!eventId) {
    return null;
  }
  return {
    source: typeof row.source === "string" ? row.source : "",
    eventId,
    scopeId: typeof row.scope_id === "string" ? row.scope_id : "",
    senderPubkey: typeof row.sender_pubkey === "string" ? row.sender_pubkey : "",
    plaintext: typeof row.plaintext === "string" ? row.plaintext : "",
    createdAt: typeof row.created_at === "number" ? row.created_at : 0,
    rank: typeof row.rank === "number" ? row.rank : 0,
  };
};

const mapVault = (row: VaultWire): PersistenceStoreVaultRow | null => {
  const remoteUrl = typeof row.remote_url === "string" ? row.remote_url.trim() : "";
  if (!remoteUrl) {
    return null;
  }
  return {
    remoteUrl,
    fileName: typeof row.file_name === "string" && row.file_name.trim()
      ? row.file_name.trim()
      : remoteUrl,
    contentType: typeof row.content_type === "string" ? row.content_type : "",
    sizeBytes: typeof row.size_bytes === "number" ? row.size_bytes : 0,
    savedAtUnixMs: typeof row.saved_at_unix_ms === "number" ? row.saved_at_unix_ms : 0,
    relativePath: typeof row.relative_path === "string" ? row.relative_path : "",
  };
};

const mapCall = (row: CallWire): PersistenceStoreCallRow | null => {
  const callId = typeof row.call_id === "string" ? row.call_id.trim() : "";
  if (!callId) {
    return null;
  }
  return {
    callId,
    peerPubkey: typeof row.peer_pubkey === "string" ? row.peer_pubkey : "",
    initiatedBy: typeof row.initiated_by === "string" ? row.initiated_by : "",
    status: typeof row.status === "string" ? row.status : "",
    startedAt: typeof row.started_at === "number" ? row.started_at : null,
    endedAt: typeof row.ended_at === "number" ? row.ended_at : null,
    durationMs: typeof row.duration_ms === "number" ? row.duration_ms : null,
  };
};

const mapWipe = (profileId: string, data: unknown): PersistenceStoreWipeReport => {
  const row = (data && typeof data === "object" ? data : {}) as WipeWire;
  return {
    profileId: typeof row.profile_id === "string" && row.profile_id.trim()
      ? row.profile_id
      : profileId,
    rowsDeleted: typeof row.rows_deleted === "number" ? row.rows_deleted : 0,
    profileRowDeleted: row.profile_row_deleted === true,
  };
};

export const createNativePersistenceStorePorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
}>): PersistenceStorePorts => {
  const profileId = params.profileId.trim() || "default";

  return {
    searchMessages: async ({ query, limit }) => {
      const trimmed = query.trim();
      if (!trimmed) {
        return [];
      }
      const result = await params.host.invoke(
        buildPersistenceSearchMessagesRequest({
          profileId,
          windowLabel: params.windowLabel,
          payload: {
            query: trimmed,
            ...(typeof limit === "number" ? { limit } : {}),
          },
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "persistence.searchMessages failed",
        );
      }
      const rows = Array.isArray(result.data) ? (result.data as SearchWire[]) : [];
      return rows
        .map(mapSearchHit)
        .filter((row): row is PersistenceStoreSearchHit => row !== null);
    },

    listVaultMediaIndex: async () => {
      const result = await params.host.invoke(
        buildPersistenceListVaultMediaIndexRequest({
          profileId,
          windowLabel: params.windowLabel,
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "persistence.listVaultMediaIndex failed",
        );
      }
      const rows = Array.isArray(result.data) ? (result.data as VaultWire[]) : [];
      return rows
        .map(mapVault)
        .filter((row): row is PersistenceStoreVaultRow => row !== null);
    },

    upsertVaultMediaIndex: async (upsert: PersistenceStoreVaultUpsertParams) => {
      const remoteUrl = upsert.remoteUrl.trim();
      if (!remoteUrl) {
        throw new Error("remote_url_required");
      }
      if (remoteUrl.startsWith("data:") || remoteUrl.startsWith("blob:")) {
        throw new Error("data:/blob: refs refused");
      }
      const fileName = upsert.fileName.trim() || remoteUrl;
      const contentType = upsert.contentType.trim() || "application/octet-stream";
      const relativePath = upsert.relativePath.trim();
      const savedAtUnixMs = typeof upsert.savedAtUnixMs === "number"
        ? upsert.savedAtUnixMs
        : Date.now();
      const result = await params.host.invoke(
        buildPersistenceUpsertVaultMediaIndexRequest({
          profileId,
          windowLabel: params.windowLabel,
          payload: {
            remote_url: remoteUrl,
            profile_id: profileId,
            relative_path: relativePath,
            saved_at_unix_ms: savedAtUnixMs,
            file_name: fileName,
            content_type: contentType,
            size_bytes: upsert.sizeBytes,
            explicit_chat_save: upsert.explicitChatSave === true,
            ...(upsert.messageEventId !== undefined
              ? { message_event_id: upsert.messageEventId }
              : {}),
          },
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "persistence.upsertVaultMediaIndex failed",
        );
      }
      return {
        remoteUrl,
        fileName,
        contentType,
        sizeBytes: upsert.sizeBytes,
        savedAtUnixMs,
        relativePath,
      };
    },

    deleteVaultMediaIndex: async (remoteUrl) => {
      const key = remoteUrl.trim();
      if (!key) {
        throw new Error("remote_url_required");
      }
      const result = await params.host.invoke(
        buildPersistenceDeleteVaultMediaIndexRequest({
          profileId,
          windowLabel: params.windowLabel,
          payload: { remote_url: key },
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "persistence.deleteVaultMediaIndex failed",
        );
      }
    },

    deleteAllVaultMediaIndex: async () => {
      const result = await params.host.invoke(
        buildPersistenceDeleteAllVaultMediaIndexRequest({
          profileId,
          windowLabel: params.windowLabel,
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage
            ?? result.errorCode
            ?? "persistence.deleteAllVaultMediaIndex failed",
        );
      }
    },

    listCallRecords: async () => {
      const result = await params.host.invoke(
        buildPersistenceListCallRecordsRequest({
          profileId,
          windowLabel: params.windowLabel,
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "persistence.listCallRecords failed",
        );
      }
      const rows = Array.isArray(result.data) ? (result.data as CallWire[]) : [];
      return rows
        .map(mapCall)
        .filter((row): row is PersistenceStoreCallRow => row !== null);
    },

    upsertCallRecord: async (row: PersistenceStoreCallUpsertParams) => {
      const callId = row.callId.trim();
      if (!callId) {
        throw new Error("call_id_required");
      }
      const result = await params.host.invoke(
        buildPersistenceUpsertCallRecordRequest({
          profileId,
          windowLabel: params.windowLabel,
          payload: {
            call_id: callId,
            profile_id: profileId,
            peer_pubkey: row.peerPubkey.trim(),
            initiated_by: row.initiatedBy.trim(),
            status: row.status.trim() || "unknown",
            started_at: row.startedAt ?? null,
            ended_at: row.endedAt ?? null,
            duration_ms: row.durationMs ?? null,
          },
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "persistence.upsertCallRecord failed",
        );
      }
    },

    wipeProfileLocalData: async (opts) => {
      const result = await params.host.invoke(
        buildPersistenceWipeProfileLocalDataRequest({
          profileId,
          windowLabel: params.windowLabel,
          payload: { removeProfileRow: opts?.removeProfileRow === true },
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "persistence.wipeProfileLocalData failed",
        );
      }
      return mapWipe(profileId, result.data);
    },
  };
};
