/**
 * K63 — native DrStore via HostEnginePort + privateTrust DR builders.
 * Soft L3 invent / Olm invent not claimed · listMeta never returns session_blob.
 */

import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  buildPrivateTrustDeleteDrSessionRequest,
  buildPrivateTrustGetDrSessionRequest,
  buildPrivateTrustListDrSessionsRequest,
  buildPrivateTrustUpsertDrSessionRequest,
} from "@obscur/engine-contracts";
import type {
  DrStoreMetaRow,
  DrStorePorts,
  DrStoreSessionRow,
  DrStoreUpsertParams,
} from "./dr-store-ports";

type MetaWire = Readonly<{
  conversation_id?: unknown;
  peer_pubkey?: unknown;
  updated_at?: unknown;
  blob_len?: unknown;
  session_blob?: unknown;
}>;

type SessionWire = Readonly<{
  conversation_id?: unknown;
  peer_pubkey?: unknown;
  session_blob?: unknown;
  updated_at?: unknown;
}>;

const mapMeta = (row: MetaWire): DrStoreMetaRow | null => {
  const conversationId = typeof row.conversation_id === "string"
    ? row.conversation_id.trim()
    : "";
  if (!conversationId) {
    return null;
  }
  return {
    conversationId,
    peerPubkey: typeof row.peer_pubkey === "string" ? row.peer_pubkey : "",
    updatedAt: typeof row.updated_at === "number" ? row.updated_at : 0,
    blobLen: typeof row.blob_len === "number" ? row.blob_len : 0,
  };
};

const toBlobArray = (value: unknown): number[] | null => {
  if (value instanceof Uint8Array) {
    return Array.from(value);
  }
  if (!Array.isArray(value)) {
    return null;
  }
  const out: number[] = [];
  for (const entry of value) {
    if (typeof entry !== "number" || !Number.isFinite(entry)) {
      return null;
    }
    out.push(entry);
  }
  return out;
};

const mapSession = (row: SessionWire): DrStoreSessionRow | null => {
  const conversationId = typeof row.conversation_id === "string"
    ? row.conversation_id.trim()
    : "";
  if (!conversationId) {
    return null;
  }
  const sessionBlob = toBlobArray(row.session_blob);
  if (!sessionBlob || sessionBlob.length === 0) {
    return null;
  }
  return {
    conversationId,
    peerPubkey: typeof row.peer_pubkey === "string" ? row.peer_pubkey : "",
    sessionBlob,
    updatedAt: typeof row.updated_at === "number" ? row.updated_at : 0,
  };
};

export const createNativeDrStorePorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
}>): DrStorePorts => {
  const profileId = params.profileId.trim() || "default";

  return {
    listMeta: async () => {
      const result = await params.host.invoke(
        buildPrivateTrustListDrSessionsRequest({
          profileId,
          windowLabel: params.windowLabel,
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "privateTrust.listDrSessions failed",
        );
      }
      const rows = Array.isArray(result.data) ? (result.data as MetaWire[]) : [];
      return rows
        .map(mapMeta)
        .filter((row): row is DrStoreMetaRow => row !== null);
    },

    get: async (conversationId) => {
      const id = conversationId.trim();
      if (!id) {
        throw new Error("conversation_id_required");
      }
      const result = await params.host.invoke(
        buildPrivateTrustGetDrSessionRequest({
          profileId,
          conversationId: id,
          windowLabel: params.windowLabel,
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "privateTrust.getDrSession failed",
        );
      }
      if (result.data == null) {
        return null;
      }
      return mapSession(result.data as SessionWire);
    },

    upsert: async (row: DrStoreUpsertParams) => {
      const conversationId = row.conversationId.trim();
      if (!conversationId) {
        throw new Error("conversation_id_required");
      }
      const sessionBlob = row.sessionBlob instanceof Uint8Array
        ? Array.from(row.sessionBlob)
        : [...row.sessionBlob];
      if (sessionBlob.length === 0) {
        throw new Error("session_blob_required");
      }
      const result = await params.host.invoke(
        buildPrivateTrustUpsertDrSessionRequest({
          profileId,
          windowLabel: params.windowLabel,
          row: {
            conversation_id: conversationId,
            profile_id: profileId,
            peer_pubkey: row.peerPubkey.trim(),
            session_blob: sessionBlob,
            ...(typeof row.updatedAt === "number" ? { updated_at: row.updatedAt } : {}),
          },
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "privateTrust.upsertDrSession failed",
        );
      }
    },

    delete: async (conversationId) => {
      const id = conversationId.trim();
      if (!id) {
        throw new Error("conversation_id_required");
      }
      const result = await params.host.invoke(
        buildPrivateTrustDeleteDrSessionRequest({
          profileId,
          conversationId: id,
          windowLabel: params.windowLabel,
        }),
      );
      if (!result.ok) {
        throw new Error(
          result.errorMessage ?? result.errorCode ?? "privateTrust.deleteDrSession failed",
        );
      }
    },
  };
};
