/**
 * AVP1c — umbrella AV Pass after dual-profile live soak.
 * Live dual-profile ≥15s video Connected green · named umbrella stamp applied ·
 * AV_CLAIMABLE true · R5e/P2 retained · ≠ invent SFU/conference · ≠ ask ENV ·
 * Soft L3 invent false · gaClaimable false.
 */

export const AVP1C = true as const;
export const AVP1C_STAMP = "avp1c" as const;
export const AVP1C_PROOF_GATE = "verify:avp1c" as const;
export const AVP1C_PASS_INVENT = false as const;
export const AVP1C_AV_CLAIMABLE = true as const;
export const AVP1C_ASK_ENV = false as const;
export const AVP1C_RESOAK_GA5B = false as const;
/** Live dual-profile Connected ≥15s video panes observed (vite-lab A/B · Obscur-Nostr signaling). */
export const AVP1C_LIVE_SOAK_GREEN = true as const;
export const AVP1C_BLOCK_REASON = "none" as const;

export const AVP1C_NAMED_ASK = "AVP1c live soak" as const;
export const AVP1C_OWNER = "apps/desktop-ui/src/avp1c-live-soak.ts" as const;
export const AVP1C_PROCEDURE =
  "specs/backend/m1-l3-dual-profile-av-soak-procedure-2026-10.md" as const;

export const AVP1C_OBSERVED = {
  harnessLanded: true,
  viteLabSingleInstanceStarted: true,
  dualProfileSessionReady: true,
  connectedAvGe15s: true,
  liveSoakGreen: true,
  avClaimable: true,
} as const;

export type Avp1cLiveSoakReadiness = Readonly<{
  harnessLanded: boolean;
  dualProfileSessionReady: boolean;
  connectedAvGe15s: boolean;
  classification: "Ready" | "Blocked" | "Pass";
  blockReason: "dual_profile_proof" | "none";
  avClaimable: boolean;
  detail: string;
}>;

export const classifyAvp1cLiveSoakReadiness = (params: Readonly<{
  harnessLanded: boolean;
  dualProfileSessionReady: boolean;
  connectedAvGe15s: boolean;
  /** Inject for tests · defaults to module AVP1C_AV_CLAIMABLE. */
  umbrellaClaimable?: boolean;
}>): Avp1cLiveSoakReadiness => {
  const umbrellaClaimable = params.umbrellaClaimable ?? AVP1C_AV_CLAIMABLE;

  if (
    params.harnessLanded
    && params.dualProfileSessionReady
    && params.connectedAvGe15s
  ) {
    if (umbrellaClaimable) {
      return {
        ...params,
        classification: "Pass",
        blockReason: "none",
        avClaimable: true,
        detail:
          "AVP1c Pass · dual-profile AV ≥15s green · umbrella AV Pass stamped · SFU/conference invent false · ≠ ask ENV",
      };
    }
    return {
      ...params,
      classification: "Ready",
      blockReason: "none",
      avClaimable: false,
      detail:
        "Preflight Ready · dual-profile AV ≥15s green · umbrella AV Pass stamp still owed under named stamp ask · avClaimable false",
    };
  }

  return {
    ...params,
    classification: "Blocked",
    blockReason: "dual_profile_proof",
    avClaimable: false,
    detail:
      "Blocked (dual_profile_proof) · AVP1c live soak incomplete · single-instance / dual-profile ≥15s unpaid · avClaimable false · ≠ ask ENV",
  };
};
