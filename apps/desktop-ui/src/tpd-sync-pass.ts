/**
 * TPS1 — typing / presence / delivery sync Pass band.
 * TPS1c dual-peer proof green · named ask Pass stamp claimed ·
 * TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE true · Soft L3 invent false · gaClaimable false ·
 * TPD1 densify ≠ invent · MainShell dump false · ≠ ask ENV.
 */

export const TPS1 = true as const;
export const TPS1_PASS_INVENT = false as const;
/** Named Pass stamp after TPS1c dual-peer lab proof (2026-12-12). */
export const TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE = true as const;
export const TPS1_TYPING_SYNC_PASS = true as const;
export const TPS1_PRESENCE_SYNC_PASS = true as const;
export const TPS1_DELIVERY_SYNC_PASS = true as const;
export const TPS1_SOFT_L3_INVENT = false as const;
export const TPS1_MAIN_SHELL_DUMP = false as const;
export const TPS1_GA_CLAIMABLE = false as const;
export const TPS1_TPD1_AS_PASS = false as const;
export const TPS1_ASK_ENV = false as const;

export const TPS1_NAMED_ASK = "typing/presence/delivery sync Pass" as const;
export const TPS1_PROOF_GATE = "verify:tps1" as const;
export const TPS1_STAMP = "tps1a" as const;
export const TPS1_OWNER = "apps/desktop-ui/src/product-signals/ports.ts" as const;

export const TPS1_SURFACES = [
  "tpd-sync-pass",
  "product-signals",
  "TypingIndicatorSurface",
  "TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE",
] as const;

export type Tps1BlockReason =
  | "incomplete_wire"
  | "inbound"
  | "proof"
  | "none";

export type Tps1SyncReadiness = Readonly<{
  tpd1ChromeWired: boolean;
  typingPeerPublishReady: boolean;
  presencePeerPublishReady: boolean;
  deliveryPeerReceiptReady: boolean;
  dualPeerProofReady: boolean;
  classification: "Ready" | "Blocked";
  blockReason: Tps1BlockReason;
  typingPresenceDeliverySyncClaimable: boolean;
  detail: string;
}>;

/**
 * Pure readiness classifier · claimable true only when Ready and module stamp claimed.
 * Device-local product-signals + TPD1 chrome alone stay Blocked (incomplete_wire).
 */
export const classifyTps1SyncReadiness = (params: Readonly<{
  tpd1ChromeWired: boolean;
  typingPeerPublishReady: boolean;
  presencePeerPublishReady: boolean;
  deliveryPeerReceiptReady: boolean;
  dualPeerProofReady: boolean;
}>): Tps1SyncReadiness => {
  const peerWireReady = (
    params.typingPeerPublishReady
    && params.presencePeerPublishReady
    && params.deliveryPeerReceiptReady
  );

  if (
    params.tpd1ChromeWired
    && peerWireReady
    && params.dualPeerProofReady
  ) {
    return {
      ...params,
      classification: "Ready",
      blockReason: "none",
      typingPresenceDeliverySyncClaimable: TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE,
      detail: TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE
        ? "Ready · typing/presence/delivery sync Pass stamped · Soft L3 invent false · lab_dual_peer_bus proof retained"
        : "Preflight Ready · TPS1c Pass stamp still owed under named ask · typingPresenceDeliverySyncClaimable false",
    };
  }

  if (params.tpd1ChromeWired && peerWireReady && !params.dualPeerProofReady) {
    return {
      ...params,
      classification: "Blocked",
      blockReason: "proof",
      typingPresenceDeliverySyncClaimable: false,
      detail:
        "Blocked (proof) · peer wire present · dual-peer/dual-window soak owed · invent false",
    };
  }

  if (
    params.tpd1ChromeWired
    && (
      params.typingPeerPublishReady
      || params.presencePeerPublishReady
      || params.deliveryPeerReceiptReady
    )
    && !peerWireReady
  ) {
    return {
      ...params,
      classification: "Blocked",
      blockReason: "inbound",
      typingPresenceDeliverySyncClaimable: false,
      detail:
        "Blocked (inbound) · partial peer publish · typing+presence+delivery hydrate owed · invent false",
    };
  }

  return {
    ...params,
    classification: "Blocked",
    blockReason: "incomplete_wire",
    typingPresenceDeliverySyncClaimable: false,
    detail:
      "Blocked (incomplete_wire) · remaster device-local product-signals / TPD1 chrome only · peer publish+hydrate missing · Pass invent false",
  };
};

/** Observed remaster truth at TPS1a tip time — local residue only. */
export const TPS1A_OBSERVED = {
  tpd1ChromeWired: true,
  typingPeerPublishReady: false,
  presencePeerPublishReady: false,
  deliveryPeerReceiptReady: false,
  dualPeerProofReady: false,
} as const;

/** TPS1b — lab peer-bus typing+presence+delivery wired. */
export const TPS1B = true as const;
export const TPS1B_STAMP = "tps1b" as const;
export const TPS1B_PROOF_GATE = "verify:tps1b" as const;
export const TPS1B_OWNER = "apps/desktop-ui/src/product-signals/lab-peer-signals-wire-ports.ts" as const;
export const TPS1B_OBSERVED = {
  tpd1ChromeWired: true,
  typingPeerPublishReady: true,
  presencePeerPublishReady: true,
  deliveryPeerReceiptReady: true,
  dualPeerProofReady: false,
} as const;

/** TPS1c — dual-peer lab proof green · Pass stamp claimed under named ask. */
export const TPS1C = true as const;
export const TPS1C_STAMP = "tps1c" as const;
export const TPS1C_PROOF_GATE = "verify:tps1c" as const;
export const TPS1C_OWNER = "apps/desktop-ui/src/product-signals/dual-peer-signals-proof.ts" as const;
export const TPS1C_PASS_STAMP_UNPAID = false as const;
export const TPS1C_OBSERVED = {
  tpd1ChromeWired: true,
  typingPeerPublishReady: true,
  presencePeerPublishReady: true,
  deliveryPeerReceiptReady: true,
  dualPeerProofReady: true,
} as const;
