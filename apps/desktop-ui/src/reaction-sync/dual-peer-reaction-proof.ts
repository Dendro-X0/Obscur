/**
 * RSP1c — dual-peer reaction matching proof (lab peer-bus).
 * Proves peer A publish → peer B hydrate matches · Pass stamp via REACTION_SYNC_CLAIMABLE.
 */

import { MESSAGE_REACTION_EMOJI } from "../private-trust/chrome/message-reaction-emoji";
import { REACTION_SYNC_CLAIMABLE } from "../rsp1-reaction-sync";
import {
  createLabReactionSyncPorts,
  resetLabReactionSyncBus,
} from "./lab-reaction-sync-ports";

export const RSP1C_DUAL_PEER_PROOF_KIND = "lab_dual_peer_bus" as const;

export type Rsp1cDualPeerProofResult = Readonly<{
  ok: true;
  kind: typeof RSP1C_DUAL_PEER_PROOF_KIND;
  messageId: string;
  peerA: string;
  peerB: string;
  emoji: string;
  peerACount: number;
  peerBHydratedCount: number;
  matching: true;
  dualPeerProofReady: true;
  reactionSyncClaimable: typeof REACTION_SYNC_CLAIMABLE;
  detail: string;
}>;

/**
 * Deterministic dual-peer proof on the shared lab bus.
 * Peer A publishes · peer B hydrates · emoji counts must match.
 */
export const runRsp1cDualPeerReactionProof = async (): Promise<Rsp1cDualPeerProofResult> => {
  resetLabReactionSyncBus();
  const ports = createLabReactionSyncPorts();
  const messageId = "rsp1c-proof-msg-1";
  const peerA = "peer-a-profile";
  const peerB = "peer-b-profile";
  const emoji = MESSAGE_REACTION_EMOJI[0];

  await ports.publishReaction({
    profileId: peerA,
    messageId,
    emoji,
    active: true,
  });

  const hydratedByB = await ports.hydrateReactions(peerB, messageId);
  const peerBHydratedCount = hydratedByB[emoji] ?? 0;
  const matching = peerBHydratedCount === 1;

  if (!matching) {
    throw new Error(
      `RSP1c dual-peer proof failed · peer B hydrated ${peerBHydratedCount} · expected 1`,
    );
  }

  // Second peer reacts — both peers see count 2.
  await ports.publishReaction({
    profileId: peerB,
    messageId,
    emoji,
    active: true,
  });
  const hydratedByA = await ports.hydrateReactions(peerA, messageId);
  if ((hydratedByA[emoji] ?? 0) !== 2) {
    throw new Error(
      `RSP1c dual-peer proof failed · peer A hydrated ${hydratedByA[emoji] ?? 0} · expected 2`,
    );
  }

  return {
    ok: true,
    kind: RSP1C_DUAL_PEER_PROOF_KIND,
    messageId,
    peerA,
    peerB,
    emoji,
    peerACount: 1,
    peerBHydratedCount: 1,
    matching: true,
    dualPeerProofReady: true,
    reactionSyncClaimable: REACTION_SYNC_CLAIMABLE,
    detail: REACTION_SYNC_CLAIMABLE
      ? "RSP1c dual-peer lab proof green · matching emoji counts · reaction sync Pass stamped"
      : "RSP1c dual-peer lab proof green · matching emoji counts · Pass stamp unpaid · claimable false",
  };
};
