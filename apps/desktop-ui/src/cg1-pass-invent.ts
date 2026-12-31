/**
 * CG1PI — invent from CG1 fence (named ask).
 * Invent refused · CG1 densify ≠ Pass invent · AVP1_CG1_AS_PASS false ·
 * umbrella AV Pass may be stamped via AVP1c path · R5e/P2 retained ·
 * Soft L3 invent false · SFU invent false · ≠ ask ENV · gaClaimable false.
 */

export const CG1PI = true as const;
export const CG1_PASS_INVENT = false as const;
export const CG1PI_AV_PASS_INVENT = false as const;
export const CG1PI_SOFT_L3_INVENT = false as const;
export const CG1PI_SFU_VIDEO_PASS = false as const;
export const CG1PI_ASK_ENV = false as const;
export const CG1PI_RESOAK = false as const;
export const CG1PI_GA_CLAIMABLE = false as const;
export const CG1PI_MAIN_SHELL_DUMP = false as const;

export const CG1PI_NAMED_ASK = "invent from CG1" as const;
export const CG1PI_PROOF_GATE = "verify:cg1pi" as const;
export const CG1PI_STAMP = "cg1pi" as const;

/** Retained parents — invent fence does not revoke densify tip or R5e/P2. */
export const CG1PI_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-12-12-consent-gates-polish-wave1.md",
  "docs/handoffs/session-checkpoint-2026-12-12-av-pass.md",
  "docs/handoffs/session-checkpoint-2026-11-19-r5e-video-usable-pass.md",
  "docs/handoffs/session-checkpoint-2026-11-19-p2-camera-webview2-pass.md",
] as const;

export const CG1PI_SURFACES = [
  "cg1-pass-invent",
  "CG1_PASS_INVENT",
  "cg1",
  "AV_CLAIMABLE",
] as const;
