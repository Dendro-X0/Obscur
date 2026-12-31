/**
 * DCS6 — GA exit honesty shelf refresh.
 * After named flip: gaClaimable true · Soft invent false · deferrals retained.
 * ≠ invent Soft L3 Fixed · Olm/SFU/Company-DC · ENV nag.
 */

import { GA_CLAIMABLE, GA_CLAIMABLE_INVENT } from "./ga-claimable";
import { GA_DEFER_ACK, GA_DEFER_ACK_GA_CLAIMABLE } from "./ga-defer-ack";
import { GA10_COLD_RUN_CLAIMABLE, GA10_GA_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

export const DCS6_GA_EXIT_HONESTY_SHELF = true as const;
export const DCS6_GA_EXIT_HONESTY_SHELF_STAMP = "dcs6" as const;
export const DCS6_GA_EXIT_HONESTY_SHELF_NAMED_ASK =
  "DCS6 GA exit honesty shelf refresh" as const;
export const DCS6_GA_EXIT_HONESTY_SHELF_PROOF_GATE =
  "verify:dcs6-ga-exit-honesty-shelf" as const;
export const DCS6_GA_EXIT_HONESTY_SHELF_OWNER =
  "apps/desktop-ui/src/dcs6-ga-exit-honesty-shelf.ts" as const;
export const DCS6_GA_EXIT_HONESTY_SHELF_CHECKLIST =
  "docs/program/ga-release-checklist-2026-12.md" as const;

export const DCS6_GA_EXIT_HONESTY_SHELF_PASS_INVENT = false as const;
export const DCS6_GA_EXIT_HONESTY_SHELF_GA_CLAIMABLE = GA_CLAIMABLE;
export const DCS6_GA_EXIT_HONESTY_SHELF_GA_CLAIMABLE_INVENT = GA_CLAIMABLE_INVENT;
export const DCS6_GA_EXIT_HONESTY_SHELF_OLM_CLAIMABLE_INVENT = false as const;
export const DCS6_GA_EXIT_HONESTY_SHELF_SFU_CLAIMABLE_INVENT = false as const;
export const DCS6_GA_EXIT_HONESTY_SHELF_ASK_ENV = false as const;

export const DCS6_GA_EXIT_HONESTY_SHELF_PARENTS = [
  "default-completion-sequence",
  "session-checkpoint-2026-12-14-dcs5-donor-cue-density-audit",
  "ga-release-checklist-2026-12",
  "ga-defer-ack",
  "ga10-packaged-stranger-cold-run",
  "ga-claimable",
] as const;

/** Honesty shelf rows after DCS0–DCS5 client queue + retained GA scoreboard. */
export const DCS6_GA_EXIT_HONESTY_ROWS = [
  { id: "GA0", status: "CLOSED · specs shelf" },
  { id: "GA1", status: "Landed (L1 practical) · band ≠ invent GA alone" },
  { id: "GA2", status: "CLOSED · remountClaimable true · Soft invent false" },
  { id: "GA3", status: "CLOSED · continuityGaClaimable true · live delta invent false" },
  { id: "GA4", status: "GA-defer (ACK) · PARKED · olmClaimable false" },
  { id: "GA5", status: "GA-defer (ACK) · PARKED · sfuVideoClaimable false" },
  { id: "GA6", status: "GA-defer (ACK) · PARKED · Company-DC Verified unclaimed" },
  { id: "GA7", status: "CLOSED · fullAppI18nClaimable true" },
  { id: "GA8", status: "CLOSED · GA8_DEPTH_CLAIMABLE true" },
  { id: "GA9", status: "CLOSED · GA9_MEMBERSHIP_CLAIMABLE true" },
  {
    id: "GA10",
    status: "CLOSED · GA10e Pass · coldRunClaimable true · band invent GA false",
  },
  { id: "DCS0-DCS5", status: "Landed (L1) · client densify/spine queue · ≠ invent GA alone" },
  { id: "DCS-LIVE", status: "PARKED · volunteered secrets only" },
  {
    id: "gaClaimable",
    status: GA_CLAIMABLE
      ? "true · named flip tip …-ga-claimable-flip · Soft invent false"
      : "false",
  },
] as const;

export type Dcs6GaExitHonestyShelf = Readonly<{
  dcs6: true;
  shelfRefreshed: true;
  gaDeferAckRetained: boolean;
  ga10ColdRunClaimable: boolean;
  gaClaimable: boolean;
  classification: "Ready" | "Blocked";
  blockReason: "none" | "ga_claimable_invent";
  detail: string;
}>;

/**
 * Honesty shelf Ready when defer ACK retained and invent fences hold.
 * gaClaimable mirrors named flip stamp.
 */
export const evaluateDcs6GaExitHonestyShelf = (): Dcs6GaExitHonestyShelf => {
  const gaDeferAckRetained = GA_DEFER_ACK === true && GA_DEFER_ACK_GA_CLAIMABLE === false;
  const ga10ColdRunClaimable = GA10_COLD_RUN_CLAIMABLE === true;
  const parentsHonest = GA10_GA_CLAIMABLE === false
    && GA_DEFER_ACK_GA_CLAIMABLE === false
    && GA_CLAIMABLE_INVENT === false;

  if (!parentsHonest) {
    return {
      dcs6: true,
      shelfRefreshed: true,
      gaDeferAckRetained,
      ga10ColdRunClaimable,
      gaClaimable: false,
      classification: "Blocked",
      blockReason: "ga_claimable_invent",
      detail: "DCS6 Blocked · gaClaimable invent refused",
    };
  }

  return {
    dcs6: true,
    shelfRefreshed: true,
    gaDeferAckRetained,
    ga10ColdRunClaimable,
    gaClaimable: GA_CLAIMABLE,
    classification: "Ready",
    blockReason: "none",
    detail: GA_CLAIMABLE
      ? "DCS6 L1 · honesty shelf · gaClaimable true (named flip) · GA-defer ACK retained · Soft invent false"
      : "DCS6 L1 · GA exit honesty shelf refreshed · gaClaimable false · DCS-LIVE PARKED · ≠ invent marketing GA",
  };
};
