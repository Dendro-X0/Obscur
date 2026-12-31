import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  buildTrustInvitePayload,
  crmStateForTrustInviteKind,
  decodeTrustInvite,
  encodeTrustInvite,
  resolveTrustInvitePeerForLocal,
  type DeliverHomeEnvelope,
} from "@obscur/private-trust-engine";
import {
  createTauriAppDataFs,
  type AppDataFsPort,
} from "../quarantine/appdata-fs";
import { createNativeCrmStorePorts } from "./native-crm-store-ports";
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

/**
 * PT1 / PT3 / R9d / R55 / K61 — native Trust via CrmStorePorts + invite/lifecycle + local labels.
 * Soft L3 Fixed / Soft L3 contact Pass not claimed · labels ≠ Continuity invent.
 */

const toTrustState = (raw: string): TrustEdgeState => {
  const state = raw.trim().toLowerCase();
  if (
    state === "pending"
    || state === "trusted"
    || state === "blocked"
    || state === "muted"
    || state === "removed"
    || state === "none"
  ) {
    return state;
  }
  return "none";
};

const mapCrmEdge = (row: Readonly<{
  peerPubkey: string;
  state: string;
  trustTier: string | null;
  updatedAtUnixMs: number;
}>): TrustEdgeRow => ({
  peerPubkey: normalizePeerPubkey(row.peerPubkey),
  state: toTrustState(row.state),
  trustTier: row.trustTier,
  updatedAtUnixMs: Number.isFinite(row.updatedAtUnixMs) ? row.updatedAtUnixMs : 0,
});

export type CreateNativeTrustPortsParams = Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
  /** Local profile pubkey for invite encode (required for PT3 wire). */
  selfPubkey?: string;
  /** Live identity after unlock · prefer over boot selfPubkey. */
  resolveSelfPubkey?: () => string | null | undefined;
  /**
   * When set, invite + lifecycle notify publish plaintext CRM bodies
   * (DM carrier / dual-window) · Soft L3 invent false · accepted ≠ delivered.
   */
  deliverHomeEnvelope?: DeliverHomeEnvelope;
  /** R9d — lab/soak dual-profile lifecycle bus (optional). */
  lifecycleBus?: TrustLifecycleBus;
  /** R55 — AppData FS for local peer labels (injectable in tests). */
  fs?: AppDataFsPort;
}>;

const labelsRelativePath = (profileId: string): string => (
  `profiles/${profileId}/peer-labels.v1.json`
);

const avatarsRelativePath = (profileId: string): string => (
  `profiles/${profileId}/peer-avatars.v1.json`
);

const parseLabels = (raw: string | null): Record<string, string> => {
  if (!raw) {
    return {};
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const out: Record<string, string> = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      const peer = normalizePeerPubkey(key);
      const label = typeof value === "string" ? value.trim() : "";
      if (peer && label) {
        out[peer] = label;
      }
    }
    return out;
  } catch {
    return {};
  }
};

export const createNativeTrustPorts = (
  params: CreateNativeTrustPortsParams,
): TrustPorts => {
  const profileId = params.profileId.trim() || "default";
  const resolveSelf = (): string => {
    const live = normalizePeerPubkey(params.resolveSelfPubkey?.() ?? "");
    if (live.length >= 8) {
      return live;
    }
    return normalizePeerPubkey(params.selfPubkey ?? "");
  };
  const fs = params.fs ?? createTauriAppDataFs();
  // K61 — CRM ownership via CrmStorePorts (subtract package helper as remaster owner).
  const crmStore = createNativeCrmStorePorts({
    host: params.host,
    profileId,
    windowLabel: params.windowLabel,
  });

  const readLabels = async (): Promise<Record<string, string>> => (
    parseLabels(await fs.readText(labelsRelativePath(profileId)))
  );

  const writeLabels = async (labels: Record<string, string>): Promise<void> => {
    const dir = `profiles/${profileId}`;
    if (!(await fs.ensureDirectory(dir))) {
      throw new Error("Peer label store unavailable");
    }
    if (!(await fs.writeText(labelsRelativePath(profileId), JSON.stringify(labels)))) {
      throw new Error("Peer label store write failed");
    }
  };

  const readAvatars = async (): Promise<Record<string, string>> => (
    parseLabels(await fs.readText(avatarsRelativePath(profileId)))
  );

  const writeAvatars = async (avatars: Record<string, string>): Promise<void> => {
    const dir = `profiles/${profileId}`;
    if (!(await fs.ensureDirectory(dir))) {
      throw new Error("Peer avatar store unavailable");
    }
    if (!(await fs.writeText(avatarsRelativePath(profileId), JSON.stringify(avatars)))) {
      throw new Error("Peer avatar store write failed");
    }
  };

  const upsert = async (
    peerPubkey: string,
    state: TrustEdgeState,
    trustTier: string | null = null,
  ): Promise<TrustEdgeRow> => {
    const peer = normalizePeerPubkey(peerPubkey);
    if (!peer) {
      throw new Error("peer_pubkey_required");
    }
    const self = resolveSelf();
    if (self && peer === self) {
      throw new Error("cannot_trust_self");
    }
    await crmStore.upsertEdge({
      peerPubkey: peer,
      state,
      trustTier,
    });
    const labels = await readLabels();
    const avatars = await readAvatars();
    return {
      peerPubkey: peer,
      state,
      trustTier,
      updatedAtUnixMs: Date.now(),
      displayLabel: labels[peer] ?? null,
      avatarUrl: avatars[peer] ?? null,
    };
  };

  const readEdge = async (peer: string): Promise<TrustEdgeRow | null> => {
    const rows = await crmStore.listEdges();
    const hit = rows.find((row) => normalizePeerPubkey(row.peerPubkey) === peer);
    if (!hit) {
      return null;
    }
    const labels = await readLabels();
    const avatars = await readAvatars();
    return {
      ...mapCrmEdge(hit),
      displayLabel: labels[peer] ?? null,
      avatarUrl: avatars[peer] ?? null,
    };
  };

  const applyLifecycleEvent = async (plaintext: string): Promise<void> => {
    const payload = decodeTrustLifecycle(plaintext);
    if (!payload || payload.kind === "group_member_remove") {
      return;
    }
    const local = resolveSelf();
    const peer = resolveLifecyclePeerForLocal({ payload, localPubkey: local });
    if (!peer) {
      return;
    }
    if (payload.kind === "connection_added") {
      const existing = await readEdge(peer);
      if (
        existing?.state === "blocked"
        || existing?.state === "trusted"
        || existing?.state === "muted"
      ) {
        return;
      }
      await upsert(peer, "pending");
      return;
    }
    await upsert(peer, "removed");
  };

  if (params.lifecycleBus) {
    const bootSelf = resolveSelf();
    if (bootSelf) {
      params.lifecycleBus.subscribe(
        bootSelf,
        (plaintext) => applyLifecycleEvent(plaintext),
      );
    }
  }

  const publishLifecycle = async (
    kind: Exclude<TrustLifecycleKind, "group_member_remove">,
    peerPubkey: string,
  ): Promise<void> => {
    const peer = normalizePeerPubkey(peerPubkey);
    const local = resolveSelf();
    if (!peer || !local) {
      return;
    }
    let payload: TrustLifecyclePayload;
    if (kind === "connection_block") {
      payload = buildTrustLifecycleBlock({ fromPubkey: local, toPubkey: peer });
    } else if (kind === "connection_added") {
      payload = buildTrustLifecycleAdded({ fromPubkey: local, toPubkey: peer });
    } else {
      payload = buildTrustLifecycleCancel({ fromPubkey: local, toPubkey: peer });
    }
    const plaintext = encodeTrustLifecycle(payload);
    params.lifecycleBus?.publish(peer, plaintext);
    if (!params.deliverHomeEnvelope) {
      return;
    }
    try {
      // Plaintext CRM body · peer subscribeDmCarrierTrustCrm ingests · ≠ T3 encrypt wrap
      // (encrypted home envelopes are not invite plaintext · dual vite-lab would miss Requests).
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
    const existing = await readEdge(peer);
    if (existing?.state === "blocked") {
      throw new Error("trust_invite_blocked_refused");
    }
    const selfPubkey = resolveSelf();
    if (!selfPubkey) {
      throw new Error("trust_invite_self_pubkey_required");
    }
    const payload = buildTrustInvitePayload({
      kind,
      fromPubkey: selfPubkey,
      toPubkey: peer,
    });
    const plaintext = encodeTrustInvite(payload);
    const edge = await upsert(peer, crmStateForTrustInviteKind(kind));

    if (!params.deliverHomeEnvelope) {
      return { edge, plaintext, deliveryStatus: "local_only" };
    }
    try {
      // Same product wire as labTrustPorts: plaintext invite on DM carrier.
      // T3/home wrap broke vite-lab dual — peer CRM subscribe only accepts invite plaintext.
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
      // K61 — list via CrmStorePorts (≠ Soft L3 invent · ≠ Soft L3 contact Pass).
      const selfPubkey = resolveSelf();
      const [rows, labels, avatars] = await Promise.all([
        crmStore.listEdges(),
        readLabels(),
        readAvatars(),
      ]);
      return rows
        .map(mapCrmEdge)
        .filter((row) => (
          row.peerPubkey
          && row.state !== "removed"
          && row.state !== "none"
          && (!selfPubkey || row.peerPubkey !== selfPubkey)
        ))
        .map((row) => ({
          ...row,
          displayLabel: labels[row.peerPubkey] ?? null,
          avatarUrl: avatars[row.peerPubkey] ?? null,
        }))
        .sort((a, b) => b.updatedAtUnixMs - a.updatedAtUnixMs);
    },
    upsertPeer: async ({ peerPubkey, state, trustTier }) => {
      const peer = normalizePeerPubkey(peerPubkey);
      const prev = peer ? (await readEdge(peer))?.state : undefined;
      const row = await upsert(peerPubkey, state, trustTier ?? null);
      if (
        state === "trusted"
        && (!prev || prev === "removed" || prev === "none")
      ) {
        await publishLifecycle("connection_added", peerPubkey);
      }
      return row;
    },
    setBlocked: async (peerPubkey) => {
      const row = await upsert(peerPubkey, "blocked");
      await publishLifecycle("connection_block", peerPubkey);
      return row;
    },
    unblockPeer: async (peerPubkey) => {
      // Soft L3: unblock ≠ trusted resurrect · local only.
      return upsert(peerPubkey, "none");
    },
    removePeer: async (peerPubkey) => {
      const row = await upsert(peerPubkey, "removed");
      await publishLifecycle("connection_cancel", peerPubkey);
      return row;
    },
    leavePeer: async (peerPubkey) => {
      const row = await upsert(peerPubkey, "removed");
      await publishLifecycle("connection_cancel", peerPubkey);
      return row;
    },
    mutePeer: async (peerPubkey) => {
      const peer = normalizePeerPubkey(peerPubkey);
      const existing = await readEdge(peer);
      if (existing?.state === "blocked") {
        throw new Error("trust_invite_blocked_refused");
      }
      return upsert(peer, "muted");
    },
    unmutePeer: async (peerPubkey) => {
      const peer = normalizePeerPubkey(peerPubkey);
      const existing = await readEdge(peer);
      if (existing?.state === "blocked") {
        throw new Error("trust_invite_blocked_refused");
      }
      return upsert(peer, "trusted");
    },
    sendTrustRequest: async (peerPubkey) => sendKind("trust_request", peerPubkey),
    acceptTrustInvite: async (peerPubkey) => sendKind("trust_accept", peerPubkey),
    ingestTrustInvitePlaintext: async (plaintext) => {
      if (decodeTrustLifecycle(plaintext)) {
        await applyLifecycleEvent(plaintext);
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
      const existing = await readEdge(peer);
      if (existing?.state === "blocked") {
        throw new Error("trust_invite_blocked_refused");
      }
      const edge = await upsert(peer, crmStateForTrustInviteKind(payload.kind));
      return { edge, plaintext, deliveryStatus: "local_only" };
    },
    setPeerLabel: async ({ peerPubkey, label, avatarUrl }) => {
      const peer = normalizePeerPubkey(peerPubkey);
      if (!peer) {
        throw new Error("peer_pubkey_required");
      }
      // Hub CX — stash Share Me label/avatar before Connect/Accept.
      // ≠ invent CRM edge · upsert later reads overlay maps.
      let nextLabel: string | null = null;
      let nextAvatar: string | null = null;
      if (label !== undefined) {
        const trimmed = label.trim();
        const labels = await readLabels();
        if (trimmed) {
          labels[peer] = trimmed;
          nextLabel = trimmed;
        } else {
          delete labels[peer];
          nextLabel = null;
        }
        await writeLabels(labels);
      } else {
        nextLabel = (await readLabels())[peer] ?? null;
      }
      if (avatarUrl !== undefined) {
        const avatars = await readAvatars();
        const url = (avatarUrl ?? "").trim();
        if (url) {
          avatars[peer] = url;
          nextAvatar = url;
        } else {
          delete avatars[peer];
          nextAvatar = null;
        }
        await writeAvatars(avatars);
      } else {
        nextAvatar = (await readAvatars())[peer] ?? null;
      }
      const existing = await readEdge(peer);
      if (!existing || existing.state === "removed" || existing.state === "none") {
        return {
          peerPubkey: peer,
          state: "none",
          trustTier: null,
          updatedAtUnixMs: Date.now(),
          displayLabel: nextLabel,
          avatarUrl: nextAvatar,
        };
      }
      return {
        ...existing,
        displayLabel: nextLabel,
        avatarUrl: nextAvatar,
        updatedAtUnixMs: Date.now(),
      };
    },
    resolvePeerByLabel: async (label) => {
      const needle = label.trim().toLowerCase();
      if (!needle) {
        return null;
      }
      const selfPubkey = resolveSelf();
      const labelsMap = await readLabels();
      const avatarsMap = await readAvatars();
      let matchPeer: string | null = null;
      for (const [peer, value] of Object.entries(labelsMap)) {
        if (value.trim().toLowerCase() !== needle) {
          continue;
        }
        const peerKey = normalizePeerPubkey(peer);
        if (!peerKey || (selfPubkey && peerKey === selfPubkey)) {
          continue;
        }
        matchPeer = peerKey;
        break;
      }
      if (!matchPeer) {
        return null;
      }
      const existing = await readEdge(matchPeer);
      if (existing && existing.state !== "removed" && existing.state !== "none") {
        return {
          ...existing,
          displayLabel: labelsMap[matchPeer] ?? existing.displayLabel ?? null,
          avatarUrl: avatarsMap[matchPeer] ?? existing.avatarUrl ?? null,
        };
      }
      return {
        peerPubkey: matchPeer,
        state: existing?.state === "removed" ? "removed" : "none",
        trustTier: null,
        updatedAtUnixMs: existing?.updatedAtUnixMs ?? Date.now(),
        displayLabel: labelsMap[matchPeer] ?? null,
        avatarUrl: avatarsMap[matchPeer] ?? null,
      };
    },
    findPeersByLabelQuery: async (query) => {
      const needle = query.trim().toLowerCase();
      if (needle.length < 2) {
        return [];
      }
      const selfPubkey = resolveSelf();
      const labelsMap = await readLabels();
      const avatarsMap = await readAvatars();
      const hits: TrustEdgeRow[] = [];
      for (const [peer, value] of Object.entries(labelsMap)) {
        const peerKey = normalizePeerPubkey(peer);
        if (!peerKey || (selfPubkey && peerKey === selfPubkey)) {
          continue;
        }
        const label = value.trim();
        if (!label || !label.toLowerCase().includes(needle)) {
          continue;
        }
        const existing = await readEdge(peerKey);
        if (existing && existing.state !== "removed" && existing.state !== "none") {
          hits.push({
            ...existing,
            displayLabel: labelsMap[peerKey] ?? existing.displayLabel ?? null,
            avatarUrl: avatarsMap[peerKey] ?? existing.avatarUrl ?? null,
          });
          continue;
        }
        hits.push({
          peerPubkey: peerKey,
          state: existing?.state === "removed" ? "removed" : "none",
          trustTier: null,
          updatedAtUnixMs: existing?.updatedAtUnixMs ?? Date.now(),
          displayLabel: labelsMap[peerKey] ?? null,
          avatarUrl: avatarsMap[peerKey] ?? null,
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
