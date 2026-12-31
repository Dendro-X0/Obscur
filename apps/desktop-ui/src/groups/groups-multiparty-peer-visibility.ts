/**
 * R5p — Groups active-room multiparty peer visibility (remaster wire).
 * multipartySyncClaimable always false · ≠ live mesh.
 */

import type { JoinedGroupsPorts } from "./ports";
import {
  createRemasterMultipartyWire,
  type RemasterMultipartyWire,
} from "./remaster-multiparty-wire";

export type ProveGroupsMultipartyPeerVisibilityResult = Readonly<{
  ok: boolean;
  multipartySyncClaimable: false;
  remasterSawPeer: boolean;
  peerSawRemaster: boolean;
  detail: string;
}>;

export const proveGroupsMultipartyPeerVisibility = async (params: Readonly<{
  remasterPorts: JoinedGroupsPorts;
  peerPorts: JoinedGroupsPorts;
  remasterPubkey: string;
  peerPubkey: string;
  groupId: string;
}>): Promise<ProveGroupsMultipartyPeerVisibilityResult> => {
  const groupId = params.groupId.trim();
  if (!groupId) {
    return {
      ok: false,
      multipartySyncClaimable: false,
      remasterSawPeer: false,
      peerSawRemaster: false,
      detail: "Group id required · multiparty sync Pass not claimed · ≠ live mesh",
    };
  }

  const remasterMarker = "r5p remaster visibility";
  const peerMarker = "r5p peer visibility";

  try {
    await params.remasterPorts.inviteMember({
      groupId,
      memberPubkey: params.peerPubkey,
    });
    await params.remasterPorts.sendMessage({
      groupId,
      plaintext: remasterMarker,
    });
    await params.peerPorts.sendMessage({
      groupId,
      plaintext: peerMarker,
    });
  } catch (error) {
    return {
      ok: false,
      multipartySyncClaimable: false,
      remasterSawPeer: false,
      peerSawRemaster: false,
      detail: error instanceof Error
        ? `${error.message} · multiparty sync Pass not claimed`
        : "Peer visibility prove failed · Pass not claimed",
    };
  }

  const remasterView = await params.remasterPorts.listMessages(groupId);
  const peerView = await params.peerPorts.listMessages(groupId);
  const peerSawRemaster = peerView.some((row) => (
    row.senderPubkey === params.remasterPubkey && row.plaintext.includes("remaster")
  ));
  const remasterSawPeer = remasterView.some((row) => (
    row.senderPubkey === params.peerPubkey && row.plaintext.includes("peer")
  ));
  const ok = peerSawRemaster && remasterSawPeer;

  return {
    ok,
    multipartySyncClaimable: false,
    remasterSawPeer,
    peerSawRemaster,
    detail: ok
      ? "Groups peer visibility proved (lab) · multiparty sync Pass not claimed · ≠ live mesh"
      : "Groups peer visibility incomplete · multiparty sync Pass not claimed · ≠ live mesh",
  };
};

export type GroupsMultipartyPeerVisibilitySoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  multipartySyncClaimable: false;
  detail: string;
}>;

/** Lab soak: create room → prove peer visibility · Pass stays false. */
export const runGroupsMultipartyPeerVisibilitySoak = async (
  wire?: RemasterMultipartyWire,
): Promise<GroupsMultipartyPeerVisibilitySoakResult> => {
  const active = wire ?? createRemasterMultipartyWire();
  const room = await active.remasterPorts.createJoined({ name: "r5p-visibility" });
  const proved = await proveGroupsMultipartyPeerVisibility({
    remasterPorts: active.remasterPorts,
    peerPorts: active.peerPorts,
    remasterPubkey: active.remasterPubkey,
    peerPubkey: active.peerPubkey,
    groupId: room.id,
  });

  if (!proved.ok || proved.multipartySyncClaimable !== false) {
    return {
      ok: false,
      classification: "Blocked",
      multipartySyncClaimable: false,
      detail: proved.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    multipartySyncClaimable: false,
    detail: proved.detail,
  };
};
