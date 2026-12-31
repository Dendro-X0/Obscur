import {
  buildTrustInvitePayload,
  crmStateForTrustInviteKind,
  decodeTrustInvite,
  encodeTrustInvite,
  resolveTrustInvitePeerForLocal,
  type DeliverHomeEnvelope,
} from "@obscur/private-trust-engine";
import type { TrustLifecycleBus } from "./lab-trust-lifecycle-bus";
import {
  normalizePeerPubkey,
  type TrustEdgeRow,
  type TrustEdgeState,
  type TrustInviteResult,
  type TrustPorts,
} from "./ports";
import {
  buildTrustLifecycleAdded,
  buildTrustLifecycleBlock,
  buildTrustLifecycleCancel,
  decodeTrustLifecycle,
  encodeTrustLifecycle,
  resolveLifecyclePeerForLocal,
  type TrustLifecycleKind,
  type TrustLifecyclePayload,
} from "./trust-lifecycle-notify";
import {
  readViteTrustCrmResidue,
  VITE_TRUST_CRM_RESIDUE_CHANGED_EVENT,
  writeViteTrustCrmResidue,
} from "./vite-trust-residue";

/**
 * PT1 / PT3 / M2b / R9a / R55 — CRM + H-dc invite + lifecycle + local labels.
 * Optional profileId → vite localStorage residue (reload-safe stranger CX).
 * Optional deliverHomeEnvelope → lab home ACK (accepted ≠ delivered).
 * Does not invent edges from DMs · ≠ Soft L3 Fixed · labels ≠ Continuity invent.
 */

export type CreateLabTrustPortsParams = Readonly<{
  /** Local profile pubkey for invite encode/ingest (lab default). */
  selfPubkey?: string;
  /**
   * Live identity after unlock · prefer over boot selfPubkey.
   * Boot-only keys break B→A invite delivery into Requests.
   */
  resolveSelfPubkey?: () => string | null | undefined;
  /** When set, invite plaintext rides home envelope POST (M2b). */
  deliverHomeEnvelope?: DeliverHomeEnvelope;
  /** R9a — dual-profile leave/remove peer demote bus. */
  lifecycleBus?: TrustLifecycleBus;
  /**
   * Hub CX — when set, hydrate/persist CRM via vite residue.
   * Omit for pure in-memory (dual-device Soft L3 lab soaks).
   */
  profileId?: string;
}>;

const LAB_SELF = "11".repeat(32);

export const createLabTrustPorts = (params?: CreateLabTrustPortsParams): TrustPorts => {
  const edges = new Map<string, TrustEdgeRow>();
  const labels = new Map<string, string>();
  const avatars = new Map<string, string>();
  const resolveSelf = (): string => {
    const live = normalizePeerPubkey(params?.resolveSelfPubkey?.() ?? "");
    if (live.length >= 8) {
      return live;
    }
    const boot = normalizePeerPubkey(params?.selfPubkey ?? "");
    if (boot.length >= 8) {
      return boot;
    }
    return normalizePeerPubkey(LAB_SELF);
  };
  const persistProfileId = params?.profileId?.trim() || "";

  if (persistProfileId) {
    const selfAtHydrate = resolveSelf();
    const residue = readViteTrustCrmResidue(persistProfileId);
    for (const [peer, label] of Object.entries(residue.labels)) {
      labels.set(peer, label);
    }
    for (const [peer, url] of Object.entries(residue.avatars)) {
      avatars.set(peer, url);
    }
    for (const edge of residue.edges) {
      // Never keep self as a "contact" · Soft L3 invent not claimed.
      if (normalizePeerPubkey(edge.peerPubkey) === selfAtHydrate) {
        continue;
      }
      edges.set(edge.peerPubkey, {
        ...edge,
        displayLabel: labels.get(edge.peerPubkey) ?? edge.displayLabel ?? null,
        avatarUrl: avatars.get(edge.peerPubkey) ?? edge.avatarUrl ?? null,
      });
    }
    labels.delete(selfAtHydrate);
    avatars.delete(selfAtHydrate);
  }

  // PP2 — identity recreate clears LS; flush module-level CRM Maps so edges do not haunt.
  if (typeof window !== "undefined" && persistProfileId) {
    window.addEventListener(VITE_TRUST_CRM_RESIDUE_CHANGED_EVENT, (event) => {
      const detail = (event as CustomEvent<{ profileId?: string; cleared?: boolean }>).detail;
      if (!detail?.cleared) {
        return;
      }
      if ((detail.profileId ?? "default") !== persistProfileId) {
        return;
      }
      edges.clear();
      labels.clear();
      avatars.clear();
    });
  }

  const persist = (): void => {
    if (!persistProfileId) {
      return;
    }
    const labelRecord: Record<string, string> = {};
    labels.forEach((label, peer) => {
      labelRecord[peer] = label;
    });
    const avatarRecord: Record<string, string> = {};
    avatars.forEach((url, peer) => {
      avatarRecord[peer] = url;
    });
    writeViteTrustCrmResidue(persistProfileId, {
      edges: Array.from(edges.values()),
      labels: labelRecord,
      avatars: avatarRecord,
    });
  };

  const withLabel = (row: TrustEdgeRow): TrustEdgeRow => ({
    ...row,
    displayLabel: labels.get(row.peerPubkey) ?? null,
    avatarUrl: avatars.get(row.peerPubkey) ?? null,
  });

  const write = (
    peerPubkey: string,
    state: TrustEdgeState,
    trustTier: string | null = null,
  ): TrustEdgeRow => {
    const peer = normalizePeerPubkey(peerPubkey);
    if (!peer) {
      throw new Error("peer_pubkey_required");
    }
    if (peer === resolveSelf()) {
      throw new Error("cannot_trust_self");
    }
    const row: TrustEdgeRow = {
      peerPubkey: peer,
      state,
      trustTier,
      updatedAtUnixMs: Date.now(),
      displayLabel: labels.get(peer) ?? null,
      avatarUrl: avatars.get(peer) ?? null,
    };
    edges.set(peer, row);
    persist();
    return row;
  };

  const assertNotBlocked = (peer: string) => {
    if (edges.get(peer)?.state === "blocked") {
      throw new Error("trust_invite_blocked_refused");
    }
  };

  const applyLifecycleEvent = (plaintext: string): void => {
    const payload = decodeTrustLifecycle(plaintext);
    if (!payload) {
      return;
    }
    if (payload.kind === "group_member_remove") {
      // Groups face owns roster apply · CRM ingest ignores.
      return;
    }
    const peer = resolveLifecyclePeerForLocal({ payload, localPubkey: resolveSelf() });
    if (!peer) {
      return;
    }
    if (payload.kind === "connection_added") {
      const existing = edges.get(peer)?.state;
      if (existing === "blocked" || existing === "trusted" || existing === "muted") {
        return;
      }
      // Soft L3: peer must Accept — land pending, never auto-trusted.
      write(peer, "pending");
      return;
    }
    // cancel / block → demote from home list (≠ Soft L3 Fixed claim).
    write(peer, "removed");
  };

  if (params?.lifecycleBus) {
    // Handler re-resolves live self · boot LAB_SELF must not freeze invite/leave routing.
    params.lifecycleBus.subscribe(resolveSelf(), applyLifecycleEvent);
  }

  const publishLifecycle = async (
    kind: Exclude<TrustLifecycleKind, "group_member_remove">,
    peerPubkey: string,
  ): Promise<void> => {
    const peer = normalizePeerPubkey(peerPubkey);
    const selfPubkey = resolveSelf();
    if (!peer || !selfPubkey) {
      return;
    }
    let payload: TrustLifecyclePayload;
    if (kind === "connection_block") {
      payload = buildTrustLifecycleBlock({ fromPubkey: selfPubkey, toPubkey: peer });
    } else if (kind === "connection_added") {
      payload = buildTrustLifecycleAdded({ fromPubkey: selfPubkey, toPubkey: peer });
    } else {
      payload = buildTrustLifecycleCancel({ fromPubkey: selfPubkey, toPubkey: peer });
    }
    const plaintext = encodeTrustLifecycle(payload);
    if (params?.lifecycleBus) {
      await params.lifecycleBus.publish(peer, plaintext);
    }
    if (!params?.deliverHomeEnvelope) {
      return;
    }
    try {
      await params.deliverHomeEnvelope({
        conversationId: peer,
        envelope: plaintext,
        clientMessageId: `life-${payload.eventId}`,
      });
    } catch {
      // Best-effort notify · local mutation already committed · ≠ Soft L3 Fixed
    }
  };

  const sendKind = async (
    kind: "trust_request" | "trust_accept",
    peerPubkey: string,
  ): Promise<TrustInviteResult> => {
    const peer = normalizePeerPubkey(peerPubkey);
    if (!peer) {
      throw new Error("peer_pubkey_required");
    }
    assertNotBlocked(peer);
    const selfPubkey = resolveSelf();
    if (!selfPubkey || selfPubkey.length < 8) {
      throw new Error("self_pubkey_required");
    }
    const payload = buildTrustInvitePayload({
      kind,
      fromPubkey: selfPubkey,
      toPubkey: peer,
    });
    const plaintext = encodeTrustInvite(payload);
    const edge = write(peer, crmStateForTrustInviteKind(kind));

    if (!params?.deliverHomeEnvelope) {
      return { edge, plaintext, deliveryStatus: "local_only" };
    }
    try {
      const ack = await params.deliverHomeEnvelope({
        conversationId: peer,
        envelope: plaintext,
        clientMessageId: `invite-${payload.inviteId}`,
      });
      const status = (ack.status ?? "accepted").trim().toLowerCase();
      if (status === "failed" || status === "rejected") {
        return { edge, plaintext, deliveryStatus: "failed" };
      }
      return { edge, plaintext, deliveryStatus: "accepted" };
    } catch {
      return { edge, plaintext, deliveryStatus: "failed" };
    }
  };

  return {
    listEdges: async () => {
      const selfPubkey = resolveSelf();
      return (
        Array.from(edges.values())
          .filter((row) => (
            row.state !== "removed"
            && row.state !== "none"
            && normalizePeerPubkey(row.peerPubkey) !== selfPubkey
          ))
          .map(withLabel)
          .sort((a, b) => b.updatedAtUnixMs - a.updatedAtUnixMs)
      );
    },
    upsertPeer: async ({ peerPubkey, state, trustTier }) => {
      const peer = normalizePeerPubkey(peerPubkey);
      const prev = peer ? edges.get(peer)?.state : undefined;
      const row = write(peerPubkey, state, trustTier ?? null);
      if (
        state === "trusted"
        && (!prev || prev === "removed" || prev === "none")
      ) {
        // OOB Add / re-add → peer lands pending for Accept (E2E confirm).
        await publishLifecycle("connection_added", peerPubkey);
      }
      return row;
    },
    setBlocked: async (peerPubkey) => {
      const row = write(peerPubkey, "blocked");
      await publishLifecycle("connection_block", peerPubkey);
      return row;
    },
    unblockPeer: async (peerPubkey) => {
      const peer = normalizePeerPubkey(peerPubkey);
      if (!peer) {
        throw new Error("peer_pubkey_required");
      }
      // Soft L3: unblock ≠ trusted resurrect · local only (peer already demoted).
      return write(peer, "none");
    },
    removePeer: async (peerPubkey) => {
      const row = write(peerPubkey, "removed");
      await publishLifecycle("connection_cancel", peerPubkey);
      return row;
    },
    leavePeer: async (peerPubkey) => {
      const row = write(peerPubkey, "removed");
      await publishLifecycle("connection_cancel", peerPubkey);
      return row;
    },
    mutePeer: async (peerPubkey) => {
      const peer = normalizePeerPubkey(peerPubkey);
      assertNotBlocked(peer);
      return write(peer, "muted");
    },
    unmutePeer: async (peerPubkey) => {
      const peer = normalizePeerPubkey(peerPubkey);
      assertNotBlocked(peer);
      return write(peer, "trusted");
    },
    sendTrustRequest: async (peerPubkey) => sendKind("trust_request", peerPubkey),
    acceptTrustInvite: async (peerPubkey) => sendKind("trust_accept", peerPubkey),
    ingestTrustInvitePlaintext: async (plaintext) => {
      if (decodeTrustLifecycle(plaintext)) {
        applyLifecycleEvent(plaintext);
        return null;
      }
      const payload = decodeTrustInvite(plaintext);
      if (!payload) {
        return null;
      }
      const peer = resolveTrustInvitePeerForLocal({ payload, localPubkey: resolveSelf() });
      if (!peer) {
        return null;
      }
      assertNotBlocked(peer);
      const edge = write(peer, crmStateForTrustInviteKind(payload.kind));
      return { edge, plaintext, deliveryStatus: "local_only" };
    },
    setPeerLabel: async ({ peerPubkey, label, avatarUrl }) => {
      const peer = normalizePeerPubkey(peerPubkey);
      if (!peer) {
        throw new Error("peer_pubkey_required");
      }
      // Hub CX — stash Share Me label/avatar before Connect/Accept.
      // ≠ invent CRM edge · write()/upsert later picks maps up via withLabel.
      if (label !== undefined) {
        const trimmed = label.trim();
        if (trimmed) {
          labels.set(peer, trimmed);
        } else {
          labels.delete(peer);
        }
      }
      if (avatarUrl !== undefined) {
        const url = (avatarUrl ?? "").trim();
        if (url) {
          avatars.set(peer, url);
        } else {
          avatars.delete(peer);
        }
      }
      const existing = edges.get(peer);
      if (!existing || existing.state === "removed" || existing.state === "none") {
        persist();
        return {
          peerPubkey: peer,
          state: "none",
          trustTier: null,
          updatedAtUnixMs: Date.now(),
          displayLabel: labels.get(peer) ?? null,
          avatarUrl: avatars.get(peer) ?? null,
        };
      }
      const row: TrustEdgeRow = {
        ...existing,
        displayLabel: labels.get(peer) ?? null,
        avatarUrl: avatars.get(peer) ?? null,
        updatedAtUnixMs: Date.now(),
      };
      edges.set(peer, row);
      persist();
      return row;
    },
    resolvePeerByLabel: async (label) => {
      const needle = label.trim().toLowerCase();
      if (!needle) {
        return null;
      }
      for (const [peer, value] of labels.entries()) {
        if (value.trim().toLowerCase() !== needle) {
          continue;
        }
        if (peer === resolveSelf()) {
          continue;
        }
        const existing = edges.get(peer);
        if (existing && existing.state !== "removed" && existing.state !== "none") {
          return withLabel(existing);
        }
        // Former / pre-Connect stash — still resolves key for Leave → Add contact.
        return {
          peerPubkey: peer,
          state: existing?.state === "removed" ? "removed" : "none",
          trustTier: null,
          updatedAtUnixMs: existing?.updatedAtUnixMs ?? Date.now(),
          displayLabel: labels.get(peer) ?? null,
          avatarUrl: avatars.get(peer) ?? null,
        };
      }
      return null;
    },
    findPeersByLabelQuery: async (query) => {
      const needle = query.trim().toLowerCase();
      if (needle.length < 2) {
        return [];
      }
      const hits: TrustEdgeRow[] = [];
      const selfPubkey = resolveSelf();
      for (const [peer, value] of labels.entries()) {
        if (peer === selfPubkey) {
          continue;
        }
        const label = value.trim();
        if (!label || !label.toLowerCase().includes(needle)) {
          continue;
        }
        const existing = edges.get(peer);
        if (existing && existing.state !== "removed" && existing.state !== "none") {
          hits.push(withLabel(existing));
          continue;
        }
        hits.push({
          peerPubkey: peer,
          state: existing?.state === "removed" ? "removed" : "none",
          trustTier: null,
          updatedAtUnixMs: existing?.updatedAtUnixMs ?? Date.now(),
          displayLabel: labels.get(peer) ?? null,
          avatarUrl: avatars.get(peer) ?? null,
        });
      }
      return hits.sort((left, right) => {
        const leftExact = (left.displayLabel ?? "").trim().toLowerCase() === needle ? 1 : 0;
        const rightExact = (right.displayLabel ?? "").trim().toLowerCase() === needle ? 1 : 0;
        if (rightExact !== leftExact) {
          return rightExact - leftExact;
        }
        return right.updatedAtUnixMs - left.updatedAtUnixMs;
      });
    },
  };
};
