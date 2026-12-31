/**
 * K61 — native CRM store via HostEnginePort + privateTrust builders.
 * Soft L3 invent / Soft L3 contact Pass not claimed.
 */

import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  buildPrivateTrustListRelationshipEdgesRequest,
  buildPrivateTrustUpsertRelationshipEdgeRequest,
} from "@obscur/engine-contracts";
import type { CrmStoreEdgeRow, CrmStorePorts } from "./crm-store-ports";

type EdgeWire = Readonly<{
  peer_pubkey?: unknown;
  state?: unknown;
  trust_tier?: unknown;
  updated_at?: unknown;
}>;

const mapEdge = (row: EdgeWire): CrmStoreEdgeRow | null => {
  const peerPubkey = typeof row.peer_pubkey === "string" ? row.peer_pubkey.trim() : "";
  if (!peerPubkey) {
    return null;
  }
  return {
    peerPubkey,
    state: typeof row.state === "string" ? row.state : "none",
    trustTier: typeof row.trust_tier === "string" ? row.trust_tier : null,
    updatedAtUnixMs: typeof row.updated_at === "number" ? row.updated_at : 0,
  };
};

export const createNativeCrmStorePorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
}>): CrmStorePorts => ({
  listEdges: async () => {
    const result = await params.host.invoke(
      buildPrivateTrustListRelationshipEdgesRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "privateTrust.listRelationshipEdges failed",
      );
    }
    const rows = Array.isArray(result.data) ? (result.data as EdgeWire[]) : [];
    return rows
      .map(mapEdge)
      .filter((row): row is CrmStoreEdgeRow => row !== null);
  },
  upsertEdge: async ({ peerPubkey, state, trustTier }) => {
    const peer = peerPubkey.trim();
    if (!peer) {
      throw new Error("peer_pubkey_required");
    }
    const result = await params.host.invoke(
      buildPrivateTrustUpsertRelationshipEdgeRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        peerPubkey: peer,
        state,
        trustTier: trustTier ?? null,
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "privateTrust.upsertRelationshipEdge failed",
      );
    }
  },
});
