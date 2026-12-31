/**
 * R5m — remaster multiparty wire (linked lab bound to remaster face).
 * ≠ multiparty sync Pass · ≠ live mesh.
 */

import type { JoinedGroupsPorts } from "./ports";
import {
  createLinkedLabJoinedGroupsPair,
  type LinkedLabJoinedGroupsPair,
  type MultipartySyncLabSoakResult,
} from "./linked-lab-joined-groups";

export type CreateRemasterMultipartyWireParams = Readonly<{
  /**
   * Hub CX — when set, hydrate/persist remaster multiparty store via vite residue.
   * Omit for pure in-memory (wire soak / honesty panel defaults).
   */
  profileId?: string;
}>;

export type RemasterMultipartyWire = Readonly<{
  pair: LinkedLabJoinedGroupsPair;
  /** Remaster Groups face — alice side of shared store. */
  remasterPorts: JoinedGroupsPorts;
  /** Peer / second profile for visibility proof. */
  peerPorts: JoinedGroupsPorts;
  remasterPubkey: string;
  peerPubkey: string;
  multipartySyncClaimable: false;
}>;

export const createRemasterMultipartyWire = (
  params?: CreateRemasterMultipartyWireParams,
): RemasterMultipartyWire => {
  const pair = createLinkedLabJoinedGroupsPair(
    params?.profileId ? { profileId: params.profileId } : undefined,
  );
  return {
    pair,
    remasterPorts: pair.alice,
    peerPorts: pair.bob,
    remasterPubkey: pair.alicePubkey,
    peerPubkey: pair.bobPubkey,
    multipartySyncClaimable: false,
  };
};

export type RemasterMultipartyWireSoakResult = MultipartySyncLabSoakResult & Readonly<{
  surface: "remaster_wire";
}>;

/** Remaster-bound dual-port visibility · Pass always false. */
export const runRemasterMultipartyWireSoak = async (
  wire?: RemasterMultipartyWire,
): Promise<RemasterMultipartyWireSoakResult> => {
  const active = wire ?? createRemasterMultipartyWire();
  const room = await active.remasterPorts.createJoined({ name: "remaster-wire-lab" });
  await active.remasterPorts.inviteMember({
    groupId: room.id,
    memberPubkey: active.peerPubkey,
  });
  await active.remasterPorts.sendMessage({
    groupId: room.id,
    plaintext: "hello from remaster",
  });
  await active.peerPorts.sendMessage({
    groupId: room.id,
    plaintext: "hello from peer",
  });
  const remasterView = await active.remasterPorts.listMessages(room.id);
  const peerView = await active.peerPorts.listMessages(room.id);
  const peerSawRemaster = peerView.some((row) => (
    row.senderPubkey === active.remasterPubkey && row.plaintext.includes("remaster")
  ));
  const remasterSawPeer = remasterView.some((row) => (
    row.senderPubkey === active.peerPubkey && row.plaintext.includes("peer")
  ));
  const ok = peerSawRemaster
    && remasterSawPeer
    && remasterView.length >= 2
    && peerView.length >= 2
    && active.multipartySyncClaimable === false;
  return {
    ok,
    classification: ok ? "Landed" : "Blocked",
    multipartySyncClaimable: false,
    aliceSawBob: remasterSawPeer,
    bobSawAlice: peerSawRemaster,
    surface: "remaster_wire",
    detail: ok
      ? "Multiparty remaster wire L1 Landed — remasterPorts↔peerPorts · multiparty sync Pass not claimed · ≠ live mesh"
      : "Multiparty remaster wire L1 Blocked — visibility failed · Pass not claimed",
  };
};
