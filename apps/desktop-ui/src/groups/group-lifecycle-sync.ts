/**
 * Remaster Soft L3 — group member leave/remove E2E over trust lifecycle CRM wire.
 * ≠ multiparty sync Pass · ≠ live mesh · Soft L3 invent false.
 */

import type { DeliverHomeEnvelope } from "@obscur/private-trust-engine";
import { normalizePeerPubkey } from "../trust/ports";
import {
  buildTrustLifecycleGroupMemberRemove,
  decodeTrustLifecycle,
  encodeTrustLifecycle,
  resolveLifecyclePeerForLocal,
} from "../trust/trust-lifecycle-notify";
import type { DmCarrierPort } from "../private-trust/broadcast-channel-dm-carrier";
import type { JoinedGroupsPorts } from "./ports";

export type PublishGroupMemberRemoveParams = Readonly<{
  selfPubkey: string;
  peerPubkey: string;
  groupId: string;
  carrier?: DmCarrierPort | null;
  deliverHomeEnvelope?: DeliverHomeEnvelope;
}>;

/** Notify one peer that a member left / was removed from a local room. */
export const publishGroupMemberRemove = async (
  params: PublishGroupMemberRemoveParams,
): Promise<void> => {
  const fromPubkey = normalizePeerPubkey(params.selfPubkey);
  const toPubkey = normalizePeerPubkey(params.peerPubkey);
  const groupId = params.groupId.trim();
  if (!fromPubkey || !toPubkey || !groupId || fromPubkey === toPubkey) {
    return;
  }
  const payload = buildTrustLifecycleGroupMemberRemove({
    fromPubkey,
    toPubkey,
    groupId,
  });
  const plaintext = encodeTrustLifecycle(payload);
  if (params.carrier) {
    try {
      params.carrier.publish({
        fromPeerId: fromPubkey,
        toPeerId: toPubkey,
        body: plaintext,
        clientMessageId: `life-${payload.eventId}`,
        sentAtUnixMs: Date.now(),
      });
    } catch {
      // best-effort
    }
  }
  if (!params.deliverHomeEnvelope) {
    return;
  }
  try {
    await params.deliverHomeEnvelope({
      conversationId: toPubkey,
      envelope: plaintext,
      clientMessageId: `life-${payload.eventId}`,
    });
  } catch {
    // best-effort
  }
};

export type ApplyInboundGroupLifecycleParams = Readonly<{
  plaintext: string;
  selfPubkey: string;
  joinedGroupsPorts: JoinedGroupsPorts;
}>;

/**
 * Apply group_member_remove: drop `fromPubkey` from local roster for groupId.
 * Addressed to self only · ≠ invent room from stranger.
 */
export const applyInboundGroupLifecycle = async (
  params: ApplyInboundGroupLifecycleParams,
): Promise<boolean> => {
  const payload = decodeTrustLifecycle(params.plaintext);
  if (!payload || payload.kind !== "group_member_remove" || !payload.groupId) {
    return false;
  }
  const self = normalizePeerPubkey(params.selfPubkey);
  const leaver = resolveLifecyclePeerForLocal({
    payload,
    localPubkey: self,
  });
  if (!leaver) {
    return false;
  }
  try {
    await params.joinedGroupsPorts.removeMember({
      groupId: payload.groupId,
      memberPubkey: leaver,
    });
    return true;
  } catch {
    // Room/member may already be absent on this device.
    return false;
  }
};

export type AttachGroupLifecycleNotifyParams = Readonly<{
  ports: JoinedGroupsPorts;
  selfPubkey: string;
  resolveSelfPubkey?: () => string | null | undefined;
  carrier?: DmCarrierPort | null;
  deliverHomeEnvelope?: DeliverHomeEnvelope;
}>;

/** Wrap leave/remove to fan out E2E member-remove lifecycle. */
export const attachGroupLifecycleNotify = (
  params: AttachGroupLifecycleNotifyParams,
): JoinedGroupsPorts => {
  const resolveSelf = (): string => normalizePeerPubkey(
    params.resolveSelfPubkey?.() ?? params.selfPubkey,
  );

  return {
    ...params.ports,
    removeMember: async (inviteParams) => {
      await params.ports.removeMember(inviteParams);
      const self = resolveSelf();
      const removed = normalizePeerPubkey(inviteParams.memberPubkey);
      if (self && removed && self !== removed) {
        await publishGroupMemberRemove({
          selfPubkey: self,
          peerPubkey: removed,
          groupId: inviteParams.groupId,
          carrier: params.carrier,
          deliverHomeEnvelope: params.deliverHomeEnvelope,
        });
      }
    },
    leaveJoined: async (groupId) => {
      const self = resolveSelf();
      let peers: string[] = [];
      try {
        const members = await params.ports.listMembers(groupId);
        peers = members
          .map((row) => normalizePeerPubkey(row.memberPubkey))
          .filter((peer) => peer && peer !== self);
      } catch {
        peers = [];
      }
      await params.ports.leaveJoined(groupId);
      if (!self) {
        return;
      }
      await Promise.all(peers.map((peer) => publishGroupMemberRemove({
        selfPubkey: self,
        peerPubkey: peer,
        groupId,
        carrier: params.carrier,
        deliverHomeEnvelope: params.deliverHomeEnvelope,
      })));
    },
  };
};
