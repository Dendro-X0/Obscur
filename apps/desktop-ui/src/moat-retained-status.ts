/**
 * MRS1 — Moat named ask · retained claimable + Pass invent refused.
 * Hub PT+Moat L3 unlocks MOAT_CLAIMABLE · full Moat Pass stays PARKED ·
 * ≠ Tor Verified invent/revoke · ≠ TB parity · ≠ CAPTCHA · ≠ ask ENV · ≠ re-soak.
 */

import { MOAT_CLAIMABLE } from "./tor/tor-moat-honesty";

export const MRS1 = true as const;
/** L3 unlock retained — still ≠ Moat Pass. */
export const MOAT_CLAIMABLE_RETAINED = MOAT_CLAIMABLE;
export const MOAT_PASS_INVENT = false as const;
export const MOAT_PASS_CLAIMABLE = false as const;
export const MRS1_CAPTCHA = false as const;
export const MRS1_TB_PARITY = false as const;
export const MRS1_TOR_VERIFIED_INVENT = false as const;
export const MRS1_ASK_ENV = false as const;
export const MRS1_RESOAK = false as const;
export const MRS1_GA_CLAIMABLE = false as const;
export const MRS1_MAIN_SHELL_DUMP = false as const;

export const MRS1_NAMED_ASK = "Moat" as const;
export const MRS1_PROOF_GATE = "verify:mrs1" as const;
export const MRS1_STAMP = "mrs1" as const;

/** Retained Moat honesty / L3 tips — invent fence does not revoke claimable. */
export const MRS1_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-11-29-hub-pt-moat-l3.md",
  "docs/handoffs/hub-pt-moat-l3-soak-latest.md",
  "docs/handoffs/session-checkpoint-2026-11-29-r6l2-moat-guided-tb-import.md",
] as const;

export const MRS1_SURFACES = [
  "moat-retained-status",
  "MOAT_CLAIMABLE",
  "MOAT_PASS_INVENT",
  "TorPreferencePanel",
] as const;
