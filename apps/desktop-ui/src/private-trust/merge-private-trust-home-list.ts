/**
 * K57 — merge remaster home list: port rows + trust edge labels / edge-only fill.
 * Stops dual membership drop of port rows. Soft L3 invent not claimed.
 * Densify: CRM edge state is not a message preview (donor shows last message / empty).
 */

import {
  isTrustHomeListState,
  normalizePeerPubkey,
  resolvePeerDisplayLabel,
  type TrustEdgeRow,
} from "../trust/ports";
import type { PrivateTrustConversationRow } from "./ports";

const CRM_STATE_PREVIEWS = new Set([
  "trusted",
  "pending",
  "muted",
  "blocked",
  "removed",
  "none",
]);

/** Prefer message preview · demote raw CRM state strings off the stranger list face. */
export const productConversationPreview = (preview: string | null | undefined): string => {
  const value = (preview ?? "").trim();
  if (!value) {
    return "";
  }
  return CRM_STATE_PREVIEWS.has(value.toLowerCase()) ? "" : value;
};

export const mergePrivateTrustHomeList = (params: Readonly<{
  portRows: ReadonlyArray<PrivateTrustConversationRow>;
  edges: ReadonlyArray<TrustEdgeRow>;
  /** Device self pubkey · never list as a contact thread. */
  selfPubkey?: string | null;
}>): ReadonlyArray<PrivateTrustConversationRow> => {
  const self = normalizePeerPubkey(params.selfPubkey ?? "");
  const byId = new Map<string, PrivateTrustConversationRow>();

  // K57 — keep every port row (ports own listed membership for this face).
  for (const row of params.portRows) {
    const id = normalizePeerPubkey(row.id);
    if (!id || (self && id === self)) {
      continue;
    }
    byId.set(id, {
      ...row,
      id,
      preview: productConversationPreview(row.preview),
    });
  }

  for (const edge of params.edges) {
    if (!isTrustHomeListState(edge.state)) {
      continue;
    }
    const id = normalizePeerPubkey(edge.peerPubkey);
    if (!id || (self && id === self)) {
      continue;
    }
    const existing = byId.get(id);
    if (!existing) {
      // Lab / CRM fill when ports map has not seeded the peer yet.
      byId.set(id, {
        id,
        peerLabel: resolvePeerDisplayLabel(id, edge.displayLabel),
        preview: "",
        updatedAtUnixMs: edge.updatedAtUnixMs,
        avatarUrl: edge.avatarUrl ?? null,
      });
      continue;
    }
    const labeled = resolvePeerDisplayLabel(id, edge.displayLabel);
    const nextAvatar = (edge.avatarUrl ?? "").trim() || existing.avatarUrl || null;
    const labelChanged = Boolean(edge.displayLabel?.trim() && existing.peerLabel !== labeled);
    const avatarChanged = nextAvatar !== (existing.avatarUrl ?? null);
    if (labelChanged || avatarChanged) {
      byId.set(id, {
        ...existing,
        peerLabel: labelChanged ? labeled : existing.peerLabel,
        avatarUrl: nextAvatar,
      });
    }
  }

  return Array.from(byId.values()).sort(
    (a, b) => b.updatedAtUnixMs - a.updatedAtUnixMs,
  );
};

/**
 * Message CTA seeds — keep peers opened from Connection Profile when CRM list
 * fails or muted peers sit outside TRUST_HOME_LIST_STATES. Soft L3 invent not claimed.
 */
export const applyMessageOpenedPeerSeeds = (
  rows: ReadonlyArray<PrivateTrustConversationRow>,
  seeds: ReadonlyMap<string, PrivateTrustConversationRow>,
): ReadonlyArray<PrivateTrustConversationRow> => {
  if (seeds.size === 0) {
    return rows;
  }
  const byId = new Map<string, PrivateTrustConversationRow>();
  for (const row of rows) {
    const id = normalizePeerPubkey(row.id);
    if (!id) {
      continue;
    }
    byId.set(id, { ...row, id });
  }
  for (const [rawId, seed] of seeds) {
    const id = normalizePeerPubkey(rawId) || normalizePeerPubkey(seed.id);
    if (!id || byId.has(id)) {
      continue;
    }
    byId.set(id, { ...seed, id });
  }
  return Array.from(byId.values()).sort(
    (a, b) => b.updatedAtUnixMs - a.updatedAtUnixMs,
  );
};
