/**
 * JIT1 — partition Trust CRM edges into Chats / Requests / Junk lanes.
 * Donor densify cue · Soft L3 invent not claimed · ≠ spam-classifier Pass.
 */

import {
  normalizePeerPubkey,
  resolvePeerDisplayLabel,
  type TrustEdgeRow,
} from "../trust/ports";
import type { PrivateTrustConversationRow } from "./ports";

export type TrustSidebarLane = "chats" | "requests" | "junk";

export const TRUST_REQUESTS_LANE_STATES = ["pending"] as const;
export const TRUST_JUNK_LANE_STATES = ["blocked"] as const;

export const isTrustRequestsLaneState = (state: string): boolean => (
  (TRUST_REQUESTS_LANE_STATES as ReadonlyArray<string>).includes(state)
);

export const isTrustJunkLaneState = (state: string): boolean => (
  (TRUST_JUNK_LANE_STATES as ReadonlyArray<string>).includes(state)
);

export const partitionTrustSidebarEdges = (
  edges: ReadonlyArray<TrustEdgeRow>,
): Readonly<{
  requests: ReadonlyArray<TrustEdgeRow>;
  junk: ReadonlyArray<TrustEdgeRow>;
}> => {
  const requests: TrustEdgeRow[] = [];
  const junk: TrustEdgeRow[] = [];
  for (const edge of edges) {
    if (isTrustRequestsLaneState(edge.state)) {
      requests.push(edge);
      continue;
    }
    if (isTrustJunkLaneState(edge.state)) {
      junk.push(edge);
    }
  }
  const byUpdated = (a: TrustEdgeRow, b: TrustEdgeRow) => b.updatedAtUnixMs - a.updatedAtUnixMs;
  return {
    requests: requests.sort(byUpdated),
    junk: junk.sort(byUpdated),
  };
};

/**
 * Chats tab — hide Requests / Junk.
 * When `requireCrmContact`, also drop orphan threads with no trusted|muted edge
 * (Leave contact must not leave undeletable hex ghosts · Soft L3 invent not claimed).
 */
export const filterConversationsForChatsLane = (
  rows: ReadonlyArray<PrivateTrustConversationRow>,
  edges: ReadonlyArray<TrustEdgeRow>,
  options?: Readonly<{ requireCrmContact?: boolean }>,
): ReadonlyArray<PrivateTrustConversationRow> => {
  const requireCrmContact = options?.requireCrmContact === true;
  const laneByPeer = new Map<string, TrustSidebarLane>();
  const chatsPeers = new Set<string>();
  for (const edge of edges) {
    const id = normalizePeerPubkey(edge.peerPubkey);
    if (!id) {
      continue;
    }
    if (isTrustRequestsLaneState(edge.state)) {
      laneByPeer.set(id, "requests");
      continue;
    }
    if (isTrustJunkLaneState(edge.state)) {
      laneByPeer.set(id, "junk");
      continue;
    }
    if (edge.state === "trusted" || edge.state === "muted") {
      chatsPeers.add(id);
    }
  }
  return rows.filter((row) => {
    const id = normalizePeerPubkey(row.id);
    if (!id) {
      return false;
    }
    const lane = laneByPeer.get(id);
    if (lane === "requests" || lane === "junk") {
      return false;
    }
    if (requireCrmContact) {
      return chatsPeers.has(id);
    }
    return true;
  });
};

/**
 * Human triage preview · contacts vs non-contacts.
 * pending = connection request (≠ spam) · blocked = Junk quarantine.
 */
export const triagePreviewForTrustState = (
  state: TrustEdgeRow["state"],
): string => {
  switch (state) {
    case "pending":
      return "Wants to connect · Accept to message";
    case "blocked":
      return "Blocked · held in Junk";
    case "trusted":
      return "Trusted contact";
    case "muted":
      return "Muted contact";
    default:
      return "Not a contact yet";
  }
};

export const mapTrustEdgeToTriageRow = (edge: TrustEdgeRow): Readonly<{
  id: string;
  label: string;
  preview: string;
  updatedAtUnixMs: number;
  state: TrustEdgeRow["state"];
}> => {
  const id = normalizePeerPubkey(edge.peerPubkey);
  return {
    id,
    label: resolvePeerDisplayLabel(id, edge.displayLabel),
    preview: triagePreviewForTrustState(edge.state),
    updatedAtUnixMs: edge.updatedAtUnixMs,
    state: edge.state,
  };
};
