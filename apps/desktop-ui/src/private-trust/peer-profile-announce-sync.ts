/**
 * Remaster Soft L3 — publish / apply peer identity announce over DM carrier.
 * Trusted|muted only · ≠ invent contacts · ≠ kind-0 / remote sync Pass.
 */

import {
  isTrustedContactForDial,
  normalizePeerPubkey,
  type TrustPorts,
} from "../trust/ports";
import {
  buildTrustProfileAnnounce,
  decodeTrustProfileAnnounce,
  encodeTrustProfileAnnounce,
  resolveTrustProfileAnnouncePeerForLocal,
} from "../trust/trust-profile-announce";
import type { DmCarrierPort } from "./broadcast-channel-dm-carrier";
import { fitPeerFaceAvatarUrl } from "./peer-face-consistency";

export type SelfProfileFace = Readonly<{
  displayName: string;
  avatarUrl: string;
}>;

export type PublishSelfProfileToTrustedPeersParams = Readonly<{
  carrier: DmCarrierPort;
  trustPorts: TrustPorts;
  selfPubkey: string;
  face: SelfProfileFace;
  /** Optional · when set, announce only to this peer (post-Accept handshake). */
  onlyPeerPubkey?: string;
}>;

export const publishSelfProfileToTrustedPeers = async (
  params: PublishSelfProfileToTrustedPeersParams,
): Promise<number> => {
  const self = normalizePeerPubkey(params.selfPubkey);
  const displayName = params.face.displayName.trim();
  const avatarUrl = await fitPeerFaceAvatarUrl(params.face.avatarUrl);
  if (!self || (!displayName && !avatarUrl)) {
    return 0;
  }
  const only = normalizePeerPubkey(params.onlyPeerPubkey ?? "");
  let targets: string[] = [];
  try {
    const edges = await params.trustPorts.listEdges();
    targets = edges
      .filter((row) => isTrustedContactForDial(row.state))
      .map((row) => normalizePeerPubkey(row.peerPubkey))
      .filter((peer) => peer && peer !== self && (!only || peer === only));
  } catch {
    return 0;
  }
  let published = 0;
  for (const toPeerId of targets) {
    try {
      const plaintext = encodeTrustProfileAnnounce(buildTrustProfileAnnounce({
        fromPubkey: self,
        toPubkey: toPeerId,
        displayName,
        avatarUrl,
      }));
      params.carrier.publish({
        fromPeerId: self,
        toPeerId,
        body: plaintext,
        clientMessageId: `prof-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
        sentAtUnixMs: Date.now(),
      });
      published += 1;
    } catch {
      // best-effort · local face already saved
    }
  }
  return published;
};

export type ApplyInboundTrustProfileAnnounceParams = Readonly<{
  plaintext: string;
  selfPubkey: string;
  trustPorts: TrustPorts;
}>;

/**
 * Apply peer face onto local CRM label/avatar when already trusted|muted.
 * Refuses strangers · Soft L3 invent false.
 */
export const applyInboundTrustProfileAnnounce = async (
  params: ApplyInboundTrustProfileAnnounceParams,
): Promise<boolean> => {
  const payload = decodeTrustProfileAnnounce(params.plaintext);
  if (!payload) {
    return false;
  }
  const self = normalizePeerPubkey(params.selfPubkey);
  const peer = resolveTrustProfileAnnouncePeerForLocal({
    payload,
    localPubkey: self,
  });
  if (!peer || !params.trustPorts.setPeerLabel) {
    return false;
  }
  let fromState = null as Awaited<ReturnType<TrustPorts["listEdges"]>>[number]["state"] | null;
  try {
    const edges = await params.trustPorts.listEdges();
    fromState = edges.find(
      (row) => normalizePeerPubkey(row.peerPubkey) === peer,
    )?.state ?? null;
  } catch {
    return false;
  }
  if (!isTrustedContactForDial(fromState)) {
    return false;
  }
  // Do not pass avatarUrl:null — empty announce must not wipe a prior peer face.
  const fittedAvatar = payload.avatarUrl
    ? await fitPeerFaceAvatarUrl(payload.avatarUrl)
    : "";
  await params.trustPorts.setPeerLabel({
    peerPubkey: peer,
    ...(payload.displayName ? { label: payload.displayName } : {}),
    ...(fittedAvatar ? { avatarUrl: fittedAvatar } : {}),
  });
  return true;
};
