/**
 * P1.2 M1–M5 — group thread fanout over trusted DM carrier.
 * Local sticky first · best-effort peer publish · Soft invent false · gaClaimable false.
 * multipartySyncClaimable true after M4 dual green + named ask `M5 claimable flip`.
 */

import type { DmCarrierPort } from "../private-trust/broadcast-channel-dm-carrier";
import type { DeliverHomeEnvelope } from "@obscur/private-trust-engine";
import { normalizePeerPubkey } from "../trust/ports";
import type { GroupThreadMessage, JoinedGroupsPorts } from "./ports";

export const GROUP_THREAD_MSG_PREFIX = "obscur.grp.msg.v1:";
export const GROUP_THREAD_MSG_VERSION = 1 as const;
/** P1.2 M5 — named ask after M4 vite-lab dual tip · ≠ Soft L3 Fixed · ≠ gaClaimable. */
export const MULTIPARTY_THREAD_FANOUT_CLAIMABLE = true as const;
/** Alias for tip / capability honesty. */
export const multipartySyncClaimable = MULTIPARTY_THREAD_FANOUT_CLAIMABLE;
export const MULTIPARTY_THREAD_FANOUT_NAMED_ASK = "M5 claimable flip" as const;
export const MULTIPARTY_THREAD_FANOUT_PROOF =
  "docs/handoffs/lab-p12-m4-group-fanout-live-dual-latest.json" as const;
export const MULTIPARTY_THREAD_FANOUT_SOFT_INVENT = false as const;
export const MULTIPARTY_THREAD_FANOUT_GA_CLAIMABLE = false as const;
export const MULTIPARTY_THREAD_FANOUT_READY_FOR_NATIVE_ONLINE_SYNC = false as const;
/** Window event after peer ingest · GroupsDoor refreshes active thread. */
export const GROUP_THREAD_FANOUT_INGESTED_EVENT = "obscur:group-thread-fanout-ingested";

export type GroupThreadMsgPayload = Readonly<{
  v: typeof GROUP_THREAD_MSG_VERSION;
  kind: "group_thread_message";
  eventId: string;
  groupId: string;
  fromPubkey: string;
  toPubkey: string;
  plaintext: string;
  createdAtUnixMs: number;
}>;

const normalizeHex = (value: string): string => value.trim().toLowerCase();

export const isGroupThreadMsgPlaintext = (plaintext: string): boolean => (
  plaintext.trim().startsWith(GROUP_THREAD_MSG_PREFIX)
);

export const buildGroupThreadMsgPayload = (params: Readonly<{
  eventId: string;
  groupId: string;
  fromPubkey: string;
  toPubkey: string;
  plaintext: string;
  createdAtUnixMs?: number;
}>): GroupThreadMsgPayload => {
  const fromPubkey = normalizeHex(params.fromPubkey);
  const toPubkey = normalizeHex(params.toPubkey);
  const groupId = params.groupId.trim();
  const eventId = params.eventId.trim();
  const plaintext = params.plaintext.trim();
  if (!fromPubkey || !toPubkey || fromPubkey === toPubkey) {
    throw new Error("group_thread_pubkey_required");
  }
  if (!groupId || !eventId || !plaintext) {
    throw new Error("group_thread_fields_required");
  }
  return {
    v: GROUP_THREAD_MSG_VERSION,
    kind: "group_thread_message",
    eventId,
    groupId,
    fromPubkey,
    toPubkey,
    plaintext,
    createdAtUnixMs: params.createdAtUnixMs ?? Date.now(),
  };
};

export const encodeGroupThreadMsg = (payload: GroupThreadMsgPayload): string => (
  `${GROUP_THREAD_MSG_PREFIX}${JSON.stringify({
    v: payload.v,
    kind: payload.kind,
    eventId: payload.eventId,
    groupId: payload.groupId,
    fromPubkey: payload.fromPubkey,
    toPubkey: payload.toPubkey,
    plaintext: payload.plaintext,
    createdAtUnixMs: payload.createdAtUnixMs,
  })}`
);

export const decodeGroupThreadMsg = (plaintext: string): GroupThreadMsgPayload | null => {
  const raw = plaintext.trim();
  if (!raw.startsWith(GROUP_THREAD_MSG_PREFIX)) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw.slice(GROUP_THREAD_MSG_PREFIX.length)) as Record<string, unknown>;
    if (parsed.v !== GROUP_THREAD_MSG_VERSION || parsed.kind !== "group_thread_message") {
      return null;
    }
    const fromPubkey = typeof parsed.fromPubkey === "string" ? normalizeHex(parsed.fromPubkey) : "";
    const toPubkey = typeof parsed.toPubkey === "string" ? normalizeHex(parsed.toPubkey) : "";
    const eventId = typeof parsed.eventId === "string" ? parsed.eventId.trim() : "";
    const groupId = typeof parsed.groupId === "string" ? parsed.groupId.trim() : "";
    const body = typeof parsed.plaintext === "string" ? parsed.plaintext.trim() : "";
    const createdAtUnixMs = typeof parsed.createdAtUnixMs === "number" && Number.isFinite(parsed.createdAtUnixMs)
      ? parsed.createdAtUnixMs
      : 0;
    if (!eventId || !groupId || !fromPubkey || !toPubkey || !body || fromPubkey === toPubkey) {
      return null;
    }
    return {
      v: GROUP_THREAD_MSG_VERSION,
      kind: "group_thread_message",
      eventId,
      groupId,
      fromPubkey,
      toPubkey,
      plaintext: body,
      createdAtUnixMs,
    };
  } catch {
    return null;
  }
};

const publishThreadPlaintext = async (params: Readonly<{
  selfPubkey: string;
  peerPubkey: string;
  plaintext: string;
  clientMessageId: string;
  carrier?: DmCarrierPort | null;
  deliverHomeEnvelope?: DeliverHomeEnvelope;
}>): Promise<"accepted" | "failed" | "local_only"> => {
  const fromPeerId = normalizePeerPubkey(params.selfPubkey);
  const toPeerId = normalizePeerPubkey(params.peerPubkey);
  if (!fromPeerId || !toPeerId || fromPeerId === toPeerId) {
    return "failed";
  }
  let carrierOk = false;
  if (params.carrier) {
    try {
      if (params.carrier.whenReady) {
        await params.carrier.whenReady(2_500);
      }
      await Promise.resolve(params.carrier.publish({
        fromPeerId,
        toPeerId,
        body: params.plaintext,
        clientMessageId: params.clientMessageId,
        sentAtUnixMs: Date.now(),
      }));
      carrierOk = true;
    } catch {
      carrierOk = false;
    }
  }
  if (params.deliverHomeEnvelope) {
    try {
      const ack = await params.deliverHomeEnvelope({
        conversationId: toPeerId,
        envelope: params.plaintext,
        clientMessageId: params.clientMessageId,
      });
      const status = (ack.status ?? "accepted").trim().toLowerCase();
      if (status !== "failed" && status !== "rejected") {
        return "accepted";
      }
    } catch {
      // fall through
    }
  }
  if (carrierOk) {
    return "accepted";
  }
  return params.carrier || params.deliverHomeEnvelope ? "failed" : "local_only";
};

export type ApplyInboundGroupThreadMsgParams = Readonly<{
  plaintext: string;
  selfPubkey: string;
  joinedGroupsPorts: JoinedGroupsPorts;
}>;

export type ApplyInboundGroupThreadMsgResult = Readonly<{
  handled: boolean;
  message?: GroupThreadMessage;
  detail?: string;
}>;

/**
 * Inbound group thread wire → local ingest when room is joined.
 * Idempotent on eventId · drop if not a member room · ≠ invent Pass.
 */
export const applyInboundGroupThreadMsg = async (
  params: ApplyInboundGroupThreadMsgParams,
): Promise<ApplyInboundGroupThreadMsgResult> => {
  const payload = decodeGroupThreadMsg(params.plaintext);
  if (!payload) {
    return { handled: false };
  }
  const self = normalizePeerPubkey(params.selfPubkey);
  if (!self || payload.toPubkey !== self) {
    return { handled: false };
  }

  const joined = await params.joinedGroupsPorts.listJoined();
  if (!joined.some((row) => row.id === payload.groupId)) {
    return { handled: true, detail: "room_not_joined" };
  }

  const existing = await params.joinedGroupsPorts.listMessages(payload.groupId);
  if (existing.some((row) => row.eventId === payload.eventId)) {
    return { handled: true, detail: "idempotent" };
  }

  if (!params.joinedGroupsPorts.ingestPeerMessage) {
    return { handled: true, detail: "ingest_unpaid" };
  }

  const message = await params.joinedGroupsPorts.ingestPeerMessage({
    groupId: payload.groupId,
    eventId: payload.eventId,
    senderPubkey: payload.fromPubkey,
    plaintext: payload.plaintext,
    createdAtUnixMs: payload.createdAtUnixMs || Date.now(),
  });
  // Notify GroupsDoor with message payload · optimistic merge beats list coalesce (K95).
  // Soft invent false · ≠ Pass invent.
  if (typeof window !== "undefined") {
    try {
      window.dispatchEvent(new CustomEvent(GROUP_THREAD_FANOUT_INGESTED_EVENT, {
        detail: {
          groupId: payload.groupId,
          eventId: payload.eventId,
          message,
        },
      }));
    } catch {
      // ignore
    }
  }
  return { handled: true, message };
};

export type AttachGroupThreadFanoutParams = Readonly<{
  ports: JoinedGroupsPorts;
  selfPubkey: string;
  resolveSelfPubkey?: () => string | null | undefined;
  /**
   * Fallback when local roster lacks hex peers (AppData member FS thin / Accept lag).
   * Typically trusted CRM edges · ≠ invent contacts · Soft invent false.
   */
  resolveExtraFanoutPeers?: (groupId: string) => Promise<ReadonlyArray<string>> | ReadonlyArray<string>;
  carrier?: DmCarrierPort | null;
  deliverHomeEnvelope?: DeliverHomeEnvelope;
}>;

/** Hex pubkey · length≥16 · excludes profile-slot ids like `default` / `profile-2`. */
const isFanoutPeerHex = (peer: string, self: string): boolean => {
  const normalized = normalizePeerPubkey(peer);
  if (!normalized || normalized === self) {
    return false;
  }
  if (!/^[0-9a-f]+$/i.test(normalized) || normalized.length < 16) {
    return false;
  }
  return true;
};

/** DEV soak probe · Soft invent false · ≠ Pass invent. */
const stampFanoutDiag = (detail: Record<string, unknown>): void => {
  if (typeof window === "undefined") {
    return;
  }
  try {
    (window as Window & { __obscurGroupFanoutLast?: unknown }).__obscurGroupFanoutLast = detail;
  } catch {
    // ignore
  }
};

/**
 * Wrap sendMessage: local sticky first · fan out to non-self roster peers over DM carrier.
 * Best-effort · local message retained on peer publish fail · claimable false.
 */
export const attachGroupThreadFanout = (
  params: AttachGroupThreadFanoutParams,
): JoinedGroupsPorts => {
  const resolveSelf = (): string => normalizePeerPubkey(
    params.resolveSelfPubkey?.() ?? params.selfPubkey,
  );

  return {
    ...params.ports,
    sendMessage: async (sendParams) => {
      const local = await params.ports.sendMessage(sendParams);
      const self = resolveSelf();
      const groupId = sendParams.groupId.trim();
      if (!self || !groupId) {
        stampFanoutDiag({
          atUnixMs: Date.now(),
          groupId,
          self,
          skipped: !self ? "self_empty" : "group_empty",
          members: [],
          fromRoster: [],
          fromExtra: [],
          targets: [],
          publishes: [],
        });
        return local;
      }
      let members: Awaited<ReturnType<JoinedGroupsPorts["listMembers"]>> = [];
      try {
        members = await params.ports.listMembers(groupId);
      } catch {
        members = [];
      }
      // Roster peers (invited / Accept) · hex only · skip profile-slot self rows.
      const fromRoster = members
        .map((row) => normalizePeerPubkey(row.memberPubkey))
        .filter((peer): peer is string => isFanoutPeerHex(peer, self));
      let fromExtra: string[] = [];
      if (fromRoster.length === 0 && params.resolveExtraFanoutPeers) {
        try {
          const extra = await params.resolveExtraFanoutPeers(groupId);
          fromExtra = [...extra]
            .map((peer) => normalizePeerPubkey(peer))
            .filter((peer): peer is string => isFanoutPeerHex(peer, self));
        } catch {
          fromExtra = [];
        }
      }
      const targets = [...new Set([...fromRoster, ...fromExtra])];
      const publishes: Array<{ peer: string; result: string }> = [];
      for (const peer of targets) {
        try {
          const payload = buildGroupThreadMsgPayload({
            eventId: local.eventId,
            groupId,
            fromPubkey: self,
            toPubkey: peer,
            plaintext: local.plaintext,
            createdAtUnixMs: local.createdAtUnixMs,
          });
          const result = await publishThreadPlaintext({
            selfPubkey: self,
            peerPubkey: peer,
            plaintext: encodeGroupThreadMsg(payload),
            clientMessageId: `grp-msg-${local.eventId}-${peer.slice(0, 8)}`,
            carrier: params.carrier,
            deliverHomeEnvelope: params.deliverHomeEnvelope,
          });
          publishes.push({ peer: peer.slice(0, 16), result });
        } catch (error) {
          // best-effort · local sticky retained
          publishes.push({
            peer: peer.slice(0, 16),
            result: `throw:${error instanceof Error ? error.message : String(error)}`.slice(0, 120),
          });
        }
      }
      stampFanoutDiag({
        atUnixMs: Date.now(),
        groupId,
        self: self.slice(0, 16),
        eventId: local.eventId,
        memberCount: members.length,
        memberSample: members.slice(0, 6).map((row) => ({
          peer: String(row.memberPubkey || "").slice(0, 16),
          role: row.role,
        })),
        fromRoster: fromRoster.map((peer) => peer.slice(0, 16)),
        fromExtra: fromExtra.map((peer) => peer.slice(0, 16)),
        targets: targets.map((peer) => peer.slice(0, 16)),
        publishes,
      });
      return local;
    },
  };
};

