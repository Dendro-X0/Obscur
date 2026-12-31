/**
 * PT1 / PT3 / R55 — Trust ports (CRM edges + H-dc invite + local labels).
 * Soft L3 contact Pass not claimed · local labels ≠ Continuity / Soft L3 invent.
 * States match libobscur relationship_state.
 */

export type TrustEdgeState =
  | "none"
  | "pending"
  | "trusted"
  | "blocked"
  | "muted"
  | "removed";

export type TrustEdgeRow = Readonly<{
  peerPubkey: string;
  state: TrustEdgeState;
  trustTier: string | null;
  updatedAtUnixMs: number;
  /** R55 — device-local alias · not CRM wire · not peer sync. */
  displayLabel?: string | null;
  /** Device-local avatar URL from share card / Settings · ≠ invent remote avatar Pass. */
  avatarUrl?: string | null;
}>;

export type SetPeerLabelParams = Readonly<{
  peerPubkey: string;
  /**
   * When provided: empty / whitespace clears the local label.
   * When omitted: leave existing label unchanged (avatar-only updates).
   */
  label?: string;
  /** Optional · when provided, updates or clears device-local avatar. */
  avatarUrl?: string | null;
}>;

export type TrustInviteResult = Readonly<{
  edge: TrustEdgeRow;
  /** Encoded invite plaintext when a wire body was produced (lab may skip deliver). */
  plaintext?: string;
  deliveryStatus?: "accepted" | "failed" | "local_only";
}>;

export type TrustPorts = Readonly<{
  listEdges: () => Promise<ReadonlyArray<TrustEdgeRow>>;
  /** Out-of-band / operator add → typically `trusted`. */
  upsertPeer: (params: Readonly<{
    peerPubkey: string;
    state: TrustEdgeState;
    trustTier?: string | null;
  }>) => Promise<TrustEdgeRow>;
  setBlocked: (peerPubkey: string) => Promise<TrustEdgeRow>;
  /**
   * R4 — clear block without resurrecting trusted (Soft L3 no-auto-accept).
   * Result state is `none` / absent from directory until invite or OOB add.
   */
  unblockPeer: (peerPubkey: string) => Promise<TrustEdgeRow>;
  removePeer: (peerPubkey: string) => Promise<TrustEdgeRow>;
  /** R4 — leave contact graph (alias of remove for Soft L3 sticky matrix). */
  leavePeer: (peerPubkey: string) => Promise<TrustEdgeRow>;
  /** M1a — mute trusted/pending peer → `muted`. */
  mutePeer: (peerPubkey: string) => Promise<TrustEdgeRow>;
  /** M1a — unmute → `trusted`. */
  unmutePeer: (peerPubkey: string) => Promise<TrustEdgeRow>;
  /** PT3 — send H-dc trust_request → CRM pending (+ optional T3 deliver). */
  sendTrustRequest: (peerPubkey: string) => Promise<TrustInviteResult>;
  /** PT3 — accept pending peer → CRM trusted (+ optional trust_accept deliver). */
  acceptTrustInvite: (peerPubkey: string) => Promise<TrustInviteResult>;
  /** PT3 — ingest sealed invite plaintext (lab/soak); refuses chat bodies. */
  ingestTrustInvitePlaintext?: (plaintext: string) => Promise<TrustInviteResult | null>;
  /**
   * R55 — set/clear a device-local display label for a peer.
   * ≠ invent Soft L3 Pass · ≠ Continuity invent · ≠ live label sync.
   */
  setPeerLabel?: (params: SetPeerLabelParams) => Promise<TrustEdgeRow>;
  /**
   * Resolve a device-local label (incl. former / removed peers) → pubkey row.
   * Enables Leave → search friend-code/label → Add contact without inventing a key.
   * ≠ invent Soft L3 Pass · ≠ vanity→key without a prior stash.
   */
  resolvePeerByLabel?: (label: string) => Promise<TrustEdgeRow | null>;
  /**
   * Substring label search across active + former (removed/none) stashes.
   * Leave must not erase re-add: Discovery surfaces former matches for Add contact.
   * ≠ invent Soft L3 Pass · ≠ vanity→key without a prior stash.
   */
  findPeersByLabelQuery?: (query: string) => Promise<ReadonlyArray<TrustEdgeRow>>;
}>;

export const TRUST_DIRECTORY_STATES: ReadonlyArray<TrustEdgeState> = [
  "trusted",
  "pending",
  "muted",
];

export const TRUST_HOME_LIST_STATES: ReadonlyArray<TrustEdgeState> = [
  "trusted",
  "pending",
];

export const isTrustDirectoryState = (state: string): boolean => (
  TRUST_DIRECTORY_STATES.includes(state as TrustEdgeState)
);

export const isTrustHomeListState = (state: string): boolean => (
  TRUST_HOME_LIST_STATES.includes(state as TrustEdgeState)
);

export const normalizePeerPubkey = (peerPubkey: string): string => (
  peerPubkey.trim().toLowerCase()
);

export const shortPeerLabel = (peerPubkey: string): string => {
  const peer = peerPubkey.trim();
  if (peer.length <= 12) {
    return peer || "peer";
  }
  return `${peer.slice(0, 8)}…${peer.slice(-4)}`;
};

/** R55 — prefer local displayLabel when set. */
export const resolvePeerDisplayLabel = (
  peerPubkey: string,
  displayLabel?: string | null,
): string => {
  const label = (displayLabel ?? "").trim();
  return label || shortPeerLabel(peerPubkey);
};

/**
 * Call / Video dial only for accepted contacts.
 * `pending` ≠ contact (Requests / Accept owed) · muted stays dialable (was trusted).
 * ≠ invent contacts · Soft L3 invent not claimed.
 */
export const isTrustedContactForDial = (
  state: TrustEdgeState | null | undefined,
): boolean => state === "trusted" || state === "muted";
