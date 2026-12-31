/**
 * Remaster group invite consent over trusted DM carrier (same path as CRM Invite/Accept).
 * Outbound Invite → peer Accept/Decline · ≠ auto-join · ≠ multiparty sync Pass · Soft invent false.
 */

import type { DeliverHomeEnvelope } from "@obscur/private-trust-engine";
import { normalizePeerPubkey } from "../trust/ports";
import type { DmCarrierPort } from "../private-trust/broadcast-channel-dm-carrier";
import type { CreateJoinedGroupParams, JoinedGroupsPorts } from "./ports";
import {
  addPendingGroupInvite,
  listPendingGroupInvites,
  removePendingGroupInvite,
  type PendingGroupInvite,
} from "./group-invite-pending-store";

export const GROUP_INVITE_CONSENT_PREFIX = "obscur.group.invite.v1:";
export const GROUP_INVITE_CONSENT_VERSION = 1 as const;

export type GroupInviteConsentKind =
  | "group_invite_request"
  | "group_invite_accept"
  | "group_invite_decline";

export type GroupInviteConsentPayload = Readonly<{
  v: typeof GROUP_INVITE_CONSENT_VERSION;
  kind: GroupInviteConsentKind;
  inviteId: string;
  fromPubkey: string;
  toPubkey: string;
  groupId: string;
  groupName: string;
  relayUrl: string;
  createdAtUnixMs: number;
}>;

const KINDS: ReadonlySet<string> = new Set([
  "group_invite_request",
  "group_invite_accept",
  "group_invite_decline",
]);

const normalizeHex = (value: string): string => value.trim().toLowerCase();

const newInviteId = (): string => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "");
  }
  return `ginv${Date.now().toString(16)}${Math.random().toString(16).slice(2, 10)}`;
};

export const isGroupInviteConsentPlaintext = (plaintext: string): boolean => (
  plaintext.trim().startsWith(GROUP_INVITE_CONSENT_PREFIX)
);

export const buildGroupInviteConsentPayload = (params: Readonly<{
  kind: GroupInviteConsentKind;
  fromPubkey: string;
  toPubkey: string;
  groupId: string;
  groupName: string;
  relayUrl?: string;
  inviteId?: string;
  createdAtUnixMs?: number;
}>): GroupInviteConsentPayload => {
  const fromPubkey = normalizeHex(params.fromPubkey);
  const toPubkey = normalizeHex(params.toPubkey);
  const groupId = params.groupId.trim();
  const groupName = params.groupName.trim() || groupId;
  if (!fromPubkey || !toPubkey || fromPubkey === toPubkey) {
    throw new Error("group_invite_pubkey_required");
  }
  if (!groupId) {
    throw new Error("group_invite_group_id_required");
  }
  return {
    v: GROUP_INVITE_CONSENT_VERSION,
    kind: params.kind,
    inviteId: (params.inviteId ?? newInviteId()).trim() || newInviteId(),
    fromPubkey,
    toPubkey,
    groupId,
    groupName,
    relayUrl: (params.relayUrl ?? "").trim(),
    createdAtUnixMs: params.createdAtUnixMs ?? Date.now(),
  };
};

export const encodeGroupInviteConsent = (payload: GroupInviteConsentPayload): string => (
  `${GROUP_INVITE_CONSENT_PREFIX}${JSON.stringify({
    v: payload.v,
    kind: payload.kind,
    inviteId: payload.inviteId,
    fromPubkey: payload.fromPubkey,
    toPubkey: payload.toPubkey,
    groupId: payload.groupId,
    groupName: payload.groupName,
    relayUrl: payload.relayUrl,
    createdAtUnixMs: payload.createdAtUnixMs,
  })}`
);

export const decodeGroupInviteConsent = (plaintext: string): GroupInviteConsentPayload | null => {
  const raw = plaintext.trim();
  if (!raw.startsWith(GROUP_INVITE_CONSENT_PREFIX)) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw.slice(GROUP_INVITE_CONSENT_PREFIX.length)) as Record<string, unknown>;
    if (parsed.v !== GROUP_INVITE_CONSENT_VERSION || typeof parsed.kind !== "string") {
      return null;
    }
    if (!KINDS.has(parsed.kind)) {
      return null;
    }
    const fromPubkey = typeof parsed.fromPubkey === "string" ? normalizeHex(parsed.fromPubkey) : "";
    const toPubkey = typeof parsed.toPubkey === "string" ? normalizeHex(parsed.toPubkey) : "";
    const inviteId = typeof parsed.inviteId === "string" ? parsed.inviteId.trim() : "";
    const groupId = typeof parsed.groupId === "string" ? parsed.groupId.trim() : "";
    const groupName = typeof parsed.groupName === "string" ? parsed.groupName.trim() : "";
    const relayUrl = typeof parsed.relayUrl === "string" ? parsed.relayUrl.trim() : "";
    const createdAtUnixMs = typeof parsed.createdAtUnixMs === "number" && Number.isFinite(parsed.createdAtUnixMs)
      ? parsed.createdAtUnixMs
      : 0;
    if (!inviteId || !fromPubkey || !toPubkey || !groupId || fromPubkey === toPubkey) {
      return null;
    }
    return {
      v: GROUP_INVITE_CONSENT_VERSION,
      kind: parsed.kind as GroupInviteConsentKind,
      inviteId,
      fromPubkey,
      toPubkey,
      groupId,
      groupName: groupName || groupId,
      relayUrl,
      createdAtUnixMs,
    };
  } catch {
    return null;
  }
};

const publishConsentPlaintext = async (params: Readonly<{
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

export type ApplyInboundGroupInviteConsentParams = Readonly<{
  plaintext: string;
  selfPubkey: string;
  joinedGroupsPorts: JoinedGroupsPorts;
}>;

export type ApplyInboundGroupInviteConsentResult = Readonly<{
  handled: boolean;
  kind?: GroupInviteConsentKind;
  pending?: PendingGroupInvite;
}>;

/**
 * Inbound consent wire:
 * - request → pending inbox (peer must Accept · ≠ auto-join)
 * - accept → keep inviter roster (already invited) · honesty event only
 * - decline → drop invited roster row on inviter
 */
export const applyInboundGroupInviteConsent = async (
  params: ApplyInboundGroupInviteConsentParams,
): Promise<ApplyInboundGroupInviteConsentResult> => {
  const payload = decodeGroupInviteConsent(params.plaintext);
  if (!payload) {
    return { handled: false };
  }
  const self = normalizePeerPubkey(params.selfPubkey);
  if (!self || payload.toPubkey !== self) {
    return { handled: false };
  }

  if (payload.kind === "group_invite_request") {
    const pending = addPendingGroupInvite({
      inviteId: payload.inviteId,
      groupId: payload.groupId,
      groupName: payload.groupName,
      relayUrl: payload.relayUrl,
      fromPubkey: payload.fromPubkey,
      createdAtUnixMs: payload.createdAtUnixMs || Date.now(),
    });
    return { handled: true, kind: payload.kind, pending };
  }

  if (payload.kind === "group_invite_decline") {
    try {
      await params.joinedGroupsPorts.removeMember({
        groupId: payload.groupId,
        memberPubkey: payload.fromPubkey,
      });
    } catch {
      // already absent
    }
    return { handled: true, kind: payload.kind };
  }

  // accept — inviter already stamped invited locally · peer joined on their device
  return { handled: true, kind: payload.kind };
};

export type RespondGroupInviteParams = Readonly<{
  pending: PendingGroupInvite;
  selfPubkey: string;
  joinedGroupsPorts: JoinedGroupsPorts;
  accept: boolean;
  carrier?: DmCarrierPort | null;
  deliverHomeEnvelope?: DeliverHomeEnvelope;
}>;

/** Invitee Accept → create/upsert room with invite groupId · Decline → drop pending only. */
export const respondGroupInviteConsent = async (
  params: RespondGroupInviteParams,
): Promise<"accepted" | "declined" | "failed"> => {
  const self = normalizePeerPubkey(params.selfPubkey);
  const peer = normalizePeerPubkey(params.pending.fromPubkey);
  if (!self || !peer) {
    return "failed";
  }

  if (params.accept) {
    const createParams: CreateJoinedGroupParams = {
      name: params.pending.groupName,
      relayUrl: params.pending.relayUrl,
      id: params.pending.groupId,
    };
    try {
      const existing = await params.joinedGroupsPorts.listJoined();
      if (!existing.some((row) => row.id === params.pending.groupId)) {
        await params.joinedGroupsPorts.createJoined(createParams);
      }
      // P1.2 — stamp inviter on invitee roster so B→A fanout has a target · ≠ Pass invent.
      try {
        await params.joinedGroupsPorts.inviteMember({
          groupId: params.pending.groupId,
          memberPubkey: peer,
        });
      } catch {
        // already on roster
      }
    } catch {
      return "failed";
    }
  }

  const payload = buildGroupInviteConsentPayload({
    kind: params.accept ? "group_invite_accept" : "group_invite_decline",
    fromPubkey: self,
    toPubkey: peer,
    groupId: params.pending.groupId,
    groupName: params.pending.groupName,
    relayUrl: params.pending.relayUrl,
    inviteId: params.pending.inviteId,
  });
  const plaintext = encodeGroupInviteConsent(payload);
  const delivery = await publishConsentPlaintext({
    selfPubkey: self,
    peerPubkey: peer,
    plaintext,
    clientMessageId: `ginv-${payload.inviteId}-${payload.kind}`,
    carrier: params.carrier,
    deliverHomeEnvelope: params.deliverHomeEnvelope,
  });
  removePendingGroupInvite(params.pending.inviteId);
  if (delivery === "failed") {
    return "failed";
  }
  return params.accept ? "accepted" : "declined";
};

export type AttachGroupInviteConsentParams = Readonly<{
  ports: JoinedGroupsPorts;
  selfPubkey: string;
  resolveSelfPubkey?: () => string | null | undefined;
  carrier?: DmCarrierPort | null;
  deliverHomeEnvelope?: DeliverHomeEnvelope;
}>;

/**
 * Wrap inviteMember: keep local invited roster · fan out consent request over DM carrier.
 * Peer must Accept before they join · ≠ live multiparty invent.
 */
export const attachGroupInviteConsent = (
  params: AttachGroupInviteConsentParams,
): JoinedGroupsPorts => {
  const resolveSelf = (): string => normalizePeerPubkey(
    params.resolveSelfPubkey?.() ?? params.selfPubkey,
  );

  return {
    ...params.ports,
    inviteMember: async (inviteParams) => {
      const self = resolveSelf();
      const peer = normalizePeerPubkey(inviteParams.memberPubkey);
      const groupId = inviteParams.groupId.trim();
      let member;
      try {
        member = await params.ports.inviteMember(inviteParams);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        // Resend consent wire when peer is already local-invited (waiting for Accept).
        if (!/already a member/i.test(message) || !peer || !groupId) {
          throw error;
        }
        const existing = await params.ports.listMembers(groupId);
        const invited = existing.find((row) => (
          normalizePeerPubkey(row.memberPubkey) === peer && row.role === "invited"
        ));
        if (!invited) {
          throw error;
        }
        member = invited;
      }
      if (!self || !peer || !groupId || self === peer) {
        return member;
      }
      let groupName = groupId;
      let relayUrl = "";
      try {
        const rows = await params.ports.listJoined();
        const row = rows.find((entry) => entry.id === groupId);
        if (row) {
          groupName = row.name;
          relayUrl = row.relayUrl;
        }
      } catch {
        // best-effort metadata
      }
      const payload = buildGroupInviteConsentPayload({
        kind: "group_invite_request",
        fromPubkey: self,
        toPubkey: peer,
        groupId,
        groupName,
        relayUrl,
      });
      const plaintext = encodeGroupInviteConsent(payload);
      const delivery = await publishConsentPlaintext({
        selfPubkey: self,
        peerPubkey: peer,
        plaintext,
        clientMessageId: `ginv-${payload.inviteId}`,
        carrier: params.carrier,
        deliverHomeEnvelope: params.deliverHomeEnvelope,
      });
      if (delivery === "failed") {
        throw new Error(
          "Group invite saved locally · peer notify failed · Soft L3 invent not claimed",
        );
      }
      return member;
    },
  };
};

export { listPendingGroupInvites };
