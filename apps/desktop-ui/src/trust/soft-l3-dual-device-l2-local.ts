/**
 * R9c / Soft L3 contact — local remaster Soft L3 dual-profile L2.
 * Lab lifecycle bus · Soft L3 contact closes reconnect accept → trusted.
 */

import { createLabTrustLifecycleBus } from "./lab-trust-lifecycle-bus";
import { createLabTrustPorts } from "./lab-trust-ports";
import { isTrustHomeListState } from "./ports";

export type SoftL3DualDeviceL2LocalMatrix = {
  inviteAcceptTrusted: boolean;
  leaveNotifiesPeerDemote: boolean;
  peerAbsentFromHomeList: boolean;
  reconnectPendingOnPeer: boolean;
  reconnectAcceptTrusted: boolean;
  chatBodyRefused: boolean;
};

export type SoftL3DualDeviceL2LocalResult = Readonly<{
  ok: boolean;
  localPeerDemoteL2Pass: boolean;
  localSoftL3ContactL2Pass: boolean;
  dualDeviceSoftL3L2Pass: false;
  softL3FixedClaimable: false;
  softL3ContactClaimable: false;
  matrix: SoftL3DualDeviceL2LocalMatrix;
  reason: string;
}>;

export const runSoftL3DualDeviceL2Local = async (): Promise<SoftL3DualDeviceL2LocalResult> => {
  const pubkeyA = "e1".repeat(32);
  const pubkeyB = "e2".repeat(32);
  const bus = createLabTrustLifecycleBus();
  const profileA = createLabTrustPorts({ selfPubkey: pubkeyA, lifecycleBus: bus });
  const profileB = createLabTrustPorts({ selfPubkey: pubkeyB, lifecycleBus: bus });

  const matrix: SoftL3DualDeviceL2LocalMatrix = {
    inviteAcceptTrusted: false,
    leaveNotifiesPeerDemote: false,
    peerAbsentFromHomeList: false,
    reconnectPendingOnPeer: false,
    reconnectAcceptTrusted: false,
    chatBodyRefused: false,
  };

  const request = await profileA.sendTrustRequest(pubkeyB);
  await profileB.ingestTrustInvitePlaintext?.(request.plaintext!);
  const accept = await profileB.acceptTrustInvite(pubkeyA);
  await profileA.ingestTrustInvitePlaintext?.(accept.plaintext!);
  matrix.inviteAcceptTrusted = (
    (await profileA.listEdges()).find((row) => row.peerPubkey === pubkeyB)?.state === "trusted"
    && (await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA)?.state === "trusted"
  );

  await profileA.leavePeer(pubkeyB);
  const peerAfter = await profileB.listEdges();
  matrix.leaveNotifiesPeerDemote = peerAfter.find((row) => row.peerPubkey === pubkeyA) === undefined;
  matrix.peerAbsentFromHomeList = peerAfter.every((row) => isTrustHomeListState(row.state));

  const reconnect = await profileA.sendTrustRequest(pubkeyB);
  await profileB.ingestTrustInvitePlaintext?.(reconnect.plaintext!);
  matrix.reconnectPendingOnPeer = (
    (await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA)?.state === "pending"
  );

  matrix.chatBodyRefused = (
    (await profileB.ingestTrustInvitePlaintext?.("please add me back")) === null
  );

  if (matrix.reconnectPendingOnPeer) {
    const reAccept = await profileB.acceptTrustInvite(pubkeyA);
    await profileA.ingestTrustInvitePlaintext?.(reAccept.plaintext!);
    matrix.reconnectAcceptTrusted = (
      (await profileA.listEdges()).find((row) => row.peerPubkey === pubkeyB)?.state === "trusted"
      && (await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA)?.state === "trusted"
    );
  }

  const demoteOk = (
    matrix.inviteAcceptTrusted
    && matrix.leaveNotifiesPeerDemote
    && matrix.peerAbsentFromHomeList
    && matrix.reconnectPendingOnPeer
    && matrix.chatBodyRefused
  );
  const contactOk = demoteOk && matrix.reconnectAcceptTrusted;

  return {
    ok: contactOk,
    localPeerDemoteL2Pass: demoteOk,
    localSoftL3ContactL2Pass: contactOk,
    dualDeviceSoftL3L2Pass: false,
    softL3FixedClaimable: false,
    softL3ContactClaimable: false,
    matrix,
    reason: contactOk
      ? "Local remaster Soft L3 contact L2 Pass · mesh dual-CDP owed for contact Pass claim"
      : demoteOk
        ? "Local peer-demote L2 Pass · reconnect accept incomplete · Soft L3 contact not claimed"
        : "Local remaster Soft L3 contact L2 incomplete",
  };
};
