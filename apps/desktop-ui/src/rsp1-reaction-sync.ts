/**
 * RSP1 — reaction sync Pass band.
 * RSP1c dual-peer proof green · named ask Pass stamp claimed ·
 * REACTION_SYNC_CLAIMABLE true · Soft L3 invent false · gaClaimable false ·
 * MOP1 densify ≠ invent · MainShell dump false · ≠ ask ENV.
 */

export const RSP1 = true as const;
export const RSP1_PASS_INVENT = false as const;
/** Named Pass stamp after RSP1c dual-peer lab proof (2026-12-12). */
export const REACTION_SYNC_CLAIMABLE = true as const;
export const RSP1_SOFT_L3_INVENT = false as const;
export const RSP1_MAIN_SHELL_DUMP = false as const;
export const RSP1_GA_CLAIMABLE = false as const;
export const RSP1_MOP1_AS_PASS = false as const;
export const RSP1_ASK_ENV = false as const;

export const RSP1_NAMED_ASK = "reaction sync Pass" as const;
export const RSP1_PROOF_GATE = "verify:rsp1" as const;
export const RSP1_STAMP = "rsp1a" as const;
export const RSP1_OWNER = "apps/desktop-ui/src/private-trust/message-reactions.ts" as const;

export const RSP1_SURFACES = [
  "rsp1-reaction-sync",
  "message-reactions",
  "MessageReactionPickerSurface",
  "REACTION_SYNC_CLAIMABLE",
] as const;

export type Rsp1BlockReason =
  | "incomplete_wire"
  | "inbound"
  | "proof"
  | "none";

export type Rsp1ReactionSyncReadiness = Readonly<{
  mop1ChromeWired: boolean;
  outboundPublishReady: boolean;
  inboundHydrateReady: boolean;
  dualPeerProofReady: boolean;
  classification: "Ready" | "Blocked";
  blockReason: Rsp1BlockReason;
  reactionSyncClaimable: boolean;
  detail: string;
}>;

/**
 * Pure readiness classifier · claimable true only when Ready and module stamp claimed.
 * Device-local residue + MOP1 chrome alone stay Blocked (incomplete_wire).
 */
export const classifyRsp1ReactionSyncReadiness = (params: Readonly<{
  mop1ChromeWired: boolean;
  outboundPublishReady: boolean;
  inboundHydrateReady: boolean;
  dualPeerProofReady: boolean;
}>): Rsp1ReactionSyncReadiness => {
  if (
    params.mop1ChromeWired
    && params.outboundPublishReady
    && params.inboundHydrateReady
    && params.dualPeerProofReady
  ) {
    return {
      mop1ChromeWired: true,
      outboundPublishReady: true,
      inboundHydrateReady: true,
      dualPeerProofReady: true,
      classification: "Ready",
      blockReason: "none",
      reactionSyncClaimable: REACTION_SYNC_CLAIMABLE,
      detail: REACTION_SYNC_CLAIMABLE
        ? "Ready · reaction sync Pass stamped · Soft L3 invent false · lab_dual_peer_bus proof retained"
        : "Preflight Ready · RSP1c Pass stamp still owed under named ask · reactionSyncClaimable false",
    };
  }

  if (params.mop1ChromeWired && params.outboundPublishReady && !params.inboundHydrateReady) {
    return {
      mop1ChromeWired: true,
      outboundPublishReady: true,
      inboundHydrateReady: false,
      dualPeerProofReady: params.dualPeerProofReady,
      classification: "Blocked",
      blockReason: "inbound",
      reactionSyncClaimable: false,
      detail:
        "Blocked (inbound) · outbound publish present · peer/relay hydrate owed · invent false",
    };
  }

  if (
    params.mop1ChromeWired
    && params.outboundPublishReady
    && params.inboundHydrateReady
    && !params.dualPeerProofReady
  ) {
    return {
      mop1ChromeWired: true,
      outboundPublishReady: true,
      inboundHydrateReady: true,
      dualPeerProofReady: false,
      classification: "Blocked",
      blockReason: "proof",
      reactionSyncClaimable: false,
      detail:
        "Blocked (proof) · wire both sides · dual-peer/dual-window soak owed · invent false",
    };
  }

  return {
    mop1ChromeWired: params.mop1ChromeWired,
    outboundPublishReady: params.outboundPublishReady,
    inboundHydrateReady: params.inboundHydrateReady,
    dualPeerProofReady: params.dualPeerProofReady,
    classification: "Blocked",
    blockReason: "incomplete_wire",
    reactionSyncClaimable: false,
    detail:
      "Blocked (incomplete_wire) · remaster device-local residue / MOP1 chrome only · publish+hydrate missing · Pass invent false",
  };
};

/** Observed remaster truth at RSP1a tip time — local residue only. */
export const RSP1A_OBSERVED = {
  mop1ChromeWired: true,
  outboundPublishReady: false,
  inboundHydrateReady: false,
  dualPeerProofReady: false,
} as const;

/** RSP1b — lab peer-bus publish+hydrate wired. */
export const RSP1B = true as const;
export const RSP1B_STAMP = "rsp1b" as const;
export const RSP1B_PROOF_GATE = "verify:rsp1b" as const;
export const RSP1B_OWNER = "apps/desktop-ui/src/reaction-sync" as const;
export const RSP1B_OBSERVED = {
  mop1ChromeWired: true,
  outboundPublishReady: true,
  inboundHydrateReady: true,
  dualPeerProofReady: false,
} as const;

/** RSP1c — dual-peer lab proof green · Pass stamp claimed under named ask. */
export const RSP1C = true as const;
export const RSP1C_STAMP = "rsp1c" as const;
export const RSP1C_PROOF_GATE = "verify:rsp1c" as const;
export const RSP1C_OWNER = "apps/desktop-ui/src/reaction-sync/dual-peer-reaction-proof.ts" as const;
export const RSP1C_PASS_STAMP_UNPAID = false as const;
export const RSP1C_OBSERVED = {
  mop1ChromeWired: true,
  outboundPublishReady: true,
  inboundHydrateReady: true,
  dualPeerProofReady: true,
} as const;
