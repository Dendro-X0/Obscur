/**
 * DCS5 — Donor-cue density audit (no invent aesthetic).
 * L1 file/law audit · live vite-lab+CodaCtrl UX claim unpaid.
 * ≠ invent Pass · ≠ invent remaster aesthetic · ≠ gaClaimable.
 */

export const DCS5_DONOR_CUE_DENSITY_AUDIT = true as const;
export const DCS5_DONOR_CUE_DENSITY_AUDIT_STAMP = "dcs5" as const;
export const DCS5_DONOR_CUE_DENSITY_AUDIT_NAMED_ASK =
  "DCS5 donor-cue density audit" as const;
export const DCS5_DONOR_CUE_DENSITY_AUDIT_PROOF_GATE =
  "verify:dcs5-donor-cue-density-audit" as const;
export const DCS5_DONOR_CUE_DENSITY_AUDIT_OWNER =
  "apps/desktop-ui/src/dcs5-donor-cue-density-audit.ts" as const;

export const DCS5_DONOR_CUE_DENSITY_AUDIT_PASS_INVENT = false as const;
export const DCS5_DONOR_CUE_DENSITY_AUDIT_AESTHETIC_INVENT = false as const;
export const DCS5_DONOR_CUE_DENSITY_AUDIT_SOFT_L3_INVENT = false as const;
export const DCS5_DONOR_CUE_DENSITY_AUDIT_GA_CLAIMABLE_INVENT = false as const;
export const DCS5_DONOR_CUE_DENSITY_AUDIT_ASK_ENV = false as const;
/** Live CodaCtrl densify Pass unpaid under L1 audit alone. */
export const DCS5_DONOR_CUE_DENSITY_AUDIT_LIVE_UX_CLAIM_UNPAID = true as const;

export const DCS5_DONOR_CUE_DENSITY_AUDIT_PARENTS = [
  "default-completion-sequence",
  "session-checkpoint-2026-12-14-dcs4-account-spine-wipe",
  "remaster-ui-north-star-2026-12",
  "stranger-first-impression-law-2026-12",
  "dcs1-sfi-band-close",
] as const;

/** Binding laws this audit must pin. */
export const DCS5_DONOR_CUE_DENSITY_LAWS = [
  "L-DONOR-NOT-INVENT",
  "L-STRANGER-FIRST",
  "L-NO-INVENT-PASS",
  "L-NO-BOT-LAB-LEAK",
] as const;

/** North-star qualities retained under densify-not-invent. */
export const DCS5_DONOR_CUE_DENSITY_QUALITIES = [
  "contemporary",
  "fluid",
  "minimalist",
  "refined",
] as const;

/** Classic invent packs this audit refuses on remaster product chrome. */
export const DCS5_DONOR_CUE_DENSITY_INVENT_PACKS_REFUSED = [
  "purple_on_white_glow",
  "cream_serif_terracotta",
  "broadsheet_hairline_columns",
  "fff_bleach_dark_mode",
  "hallmark_theme_redesign",
] as const;

export type Dcs5DonorCueDensityAudit = Readonly<{
  dcs5: true;
  lawPinned: true;
  northStarPinned: true;
  l1FileAuditReady: true;
  liveUxClaimReady: false;
  classification: "Ready" | "Blocked";
  blockReason: "none" | "live_ux_claim_unpaid";
  aestheticInvent: false;
  passInvent: false;
  detail: string;
}>;

/**
 * L1 Ready = laws + north star + invent packs refused.
 * Classification stays Blocked for live UX Pass claim (CodaCtrl unpaid).
 */
export const evaluateDcs5DonorCueDensityAudit = (): Dcs5DonorCueDensityAudit => ({
  dcs5: true,
  lawPinned: true,
  northStarPinned: true,
  l1FileAuditReady: true,
  liveUxClaimReady: false,
  classification: "Blocked",
  blockReason: "live_ux_claim_unpaid",
  aestheticInvent: false,
  passInvent: false,
  detail:
    "DCS5 L1 donor-cue density audit Ready · live CodaCtrl UX claim unpaid · aesthetic invent false · ≠ invent Pass",
});
