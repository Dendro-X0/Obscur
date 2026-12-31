/**
 * P0 — GA exit readiness vs bar §1 with GA-defer ACK retained.
 * After named ask `flip gaClaimable` → GaClaimableLanded · Soft invent false.
 * ≠ invent Soft L3 Fixed · Continuity live delta · Olm/SFU · ENV nag.
 */

import {
  GA_CLAIMABLE,
  GA_CLAIMABLE_ASK_ENV,
  GA_CLAIMABLE_INVENT,
} from "./ga-claimable";
import { GA2_GA_CLAIMABLE, GA2_REMOUNT_CLAIMABLE } from "./ga2-soft-l3-remount";
import { GA3_CONTINUITY_GA_CLAIMABLE, GA3_GA_CLAIMABLE } from "./ga3-continuity-ga";
import {
  GA_DEFER_ACK,
  GA_DEFER_ACK_ASK_ENV,
  GA_DEFER_ACK_COMPANY_DC_VERIFIED,
  GA_DEFER_ACK_GA_CLAIMABLE,
  GA_DEFER_ACK_OLM_CLAIMABLE,
  GA_DEFER_ACK_SFU_VIDEO_CLAIMABLE,
  GA_DEFER_ACK_SIGNED,
} from "./ga-defer-ack";
import { GA7_FULL_APP_I18N_CLAIMABLE } from "./ga7-full-app-i18n";
import { GA8_DEPTH_CLAIMABLE } from "./ga8-notifications-block-privacy";
import { GA9_MEMBERSHIP_CLAIMABLE } from "./ga9-groups-membership";
import {
  GA10_COLD_RUN_CLAIMABLE,
  GA10_GA_CLAIMABLE,
} from "./ga10-packaged-stranger-cold-run";

export const P0_GA_EXIT_READINESS_STAMP = "p0-ga-exit" as const;
export const P0_GA_EXIT_READINESS_NAMED_ASK =
  "P0 GA exit readiness · limitations + bar §1 matrix" as const;
export const P0_GA_EXIT_READINESS_PROOF_GATE =
  "verify:p0-ga-exit-readiness" as const;
export const P0_GA_EXIT_READINESS_OWNER =
  "apps/desktop-ui/src/p0-ga-exit-readiness.ts" as const;
export const P0_GA_EXIT_READINESS_PLAN =
  "docs/program/production-public-release-plan-2026-12.md" as const;
export const P0_GA_EXIT_READINESS_LIMITATIONS =
  "docs/program/obscur-v2-known-limitations.md" as const;
export const P0_GA_EXIT_READINESS_BAR =
  "specs/backend/ga-release-bar-2026-12.md" as const;

export const P0_GA_EXIT_READINESS_PASS_INVENT = false as const;
/** Mirrors product flip stamp · true after named `flip gaClaimable`. */
export const P0_GA_EXIT_READINESS_GA_CLAIMABLE = GA_CLAIMABLE;
export const P0_GA_EXIT_READINESS_GA_CLAIMABLE_INVENT = GA_CLAIMABLE_INVENT;
export const P0_GA_EXIT_READINESS_ASK_ENV = GA_CLAIMABLE_ASK_ENV;

/** Bar §1 rows with deferrals allowed for GA4–GA6. */
export const P0_GA_EXIT_BAR_SECTION1_ROWS = [
  {
    id: "stranger_cold_run",
    label: "Stranger cold-run (GA10)",
    owed: "GA10e Pass · coldRunClaimable",
  },
  {
    id: "soft_l3_remount",
    label: "Soft L3 remount (GA2)",
    owed: "remountClaimable",
  },
  {
    id: "carriers_honest",
    label: "Carriers honesty",
    owed: "Olm/SFU/Company-DC GA-defer ACK · claimables false · ≠ ENV nag",
  },
  {
    id: "continuity_ga",
    label: "Continuity GA-usable (GA3)",
    owed: "continuityGaClaimable · live delta ≠ invent",
  },
  {
    id: "media_voice_sfu_defer",
    label: "Media · 1:1 voice + SFU defer",
    owed: "sfuVideoClaimable false · GA-defer ACK",
  },
  {
    id: "daily_depth",
    label: "Daily depth (GA7–GA9)",
    owed: "i18n · notifications/privacy · groups membership claimables",
  },
  {
    id: "non_claims_locked",
    label: "Non-claims locked",
    owed: "band invent fences · named flip or gaClaimable false · ≠ Soft invent",
  },
] as const;

export type P0GaExitBarRowState = Readonly<{
  id: (typeof P0_GA_EXIT_BAR_SECTION1_ROWS)[number]["id"];
  met: boolean;
  detail: string;
}>;

export type P0GaExitReadiness = Readonly<{
  stamp: typeof P0_GA_EXIT_READINESS_STAMP;
  posture: "A_ga_with_deferrals";
  gaDeferAckRetained: boolean;
  gaClaimable: boolean;
  gaClaimableInvent: false;
  askEnv: false;
  rows: ReadonlyArray<P0GaExitBarRowState>;
  metCount: number;
  owedCount: number;
  /**
   * ReadyForMaintainerFlipAsk = bar green · flip unpaid.
   * GaClaimableLanded = named flip tip stamped.
   * Blocked = missing closed band / ACK / invent fence broken.
   */
  classification: "ReadyForMaintainerFlipAsk" | "GaClaimableLanded" | "Blocked";
  blockReason:
    | "none"
    | "cold_run"
    | "remount"
    | "carriers"
    | "continuity"
    | "media"
    | "daily_depth"
    | "non_claims"
    | "ga_claimable_invent";
  detail: string;
}>;

const row = (
  id: P0GaExitBarRowState["id"],
  met: boolean,
  detail: string,
): P0GaExitBarRowState => ({ id, met, detail });

/**
 * Evaluate GA exit readiness for posture A (deferrals retained).
 * gaClaimable true only when named flip stamp is set.
 */
export const evaluateP0GaExitReadiness = (): P0GaExitReadiness => {
  const gaDeferAckRetained = GA_DEFER_ACK === true
    && GA_DEFER_ACK_SIGNED === true
    && GA_DEFER_ACK_GA_CLAIMABLE === false
    && GA_DEFER_ACK_ASK_ENV === false;

  const carriersHonest = gaDeferAckRetained
    && GA_DEFER_ACK_OLM_CLAIMABLE === false
    && GA_DEFER_ACK_SFU_VIDEO_CLAIMABLE === false
    && GA_DEFER_ACK_COMPANY_DC_VERIFIED === false;

  const bandInventFalse = GA10_GA_CLAIMABLE === false
    && GA2_GA_CLAIMABLE === false
    && GA3_GA_CLAIMABLE === false;
  const inventFenceHeld = GA_CLAIMABLE_INVENT === false
    && P0_GA_EXIT_READINESS_GA_CLAIMABLE_INVENT === false;
  // Post named flip: GA_CLAIMABLE is true as const — honesty = invent fence + flip retained.
  const namedFlipHonest = GA_CLAIMABLE === true && inventFenceHeld;
  const nonClaimsLocked = bandInventFalse
    && inventFenceHeld
    && namedFlipHonest;

  const rows: ReadonlyArray<P0GaExitBarRowState> = [
    row(
      "stranger_cold_run",
      GA10_COLD_RUN_CLAIMABLE === true,
      GA10_COLD_RUN_CLAIMABLE
        ? "GA10e coldRunClaimable true"
        : "GA10 cold-run unpaid",
    ),
    row(
      "soft_l3_remount",
      GA2_REMOUNT_CLAIMABLE === true,
      GA2_REMOUNT_CLAIMABLE
        ? "GA2 remountClaimable true"
        : "GA2 remount unpaid",
    ),
    row(
      "carriers_honest",
      carriersHonest,
      carriersHonest
        ? "GA4/GA5/GA6 GA-defer ACK · claimables false · ≠ ENV nag"
        : "GA-defer ACK / carrier invent fence broken",
    ),
    row(
      "continuity_ga",
      GA3_CONTINUITY_GA_CLAIMABLE === true,
      GA3_CONTINUITY_GA_CLAIMABLE
        ? "GA3 continuityGaClaimable true · live delta invent false"
        : "GA3 Continuity unpaid",
    ),
    row(
      "media_voice_sfu_defer",
      GA_DEFER_ACK_SFU_VIDEO_CLAIMABLE === false && gaDeferAckRetained,
      "SFU video GA-defer ACK · sfuVideoClaimable false · 1:1 voice retained",
    ),
    row(
      "daily_depth",
      GA7_FULL_APP_I18N_CLAIMABLE === true
        && GA8_DEPTH_CLAIMABLE === true
        && GA9_MEMBERSHIP_CLAIMABLE === true,
      "GA7–GA9 claimables true · Soft invent false",
    ),
    row(
      "non_claims_locked",
      nonClaimsLocked,
      namedFlipHonest
        ? "named flip · band invent fences held · Soft invent false"
        : nonClaimsLocked
          ? "gaClaimable false · band invent fences held"
          : "gaClaimable invent fence broken",
    ),
  ];

  const metCount = rows.filter((r) => r.met).length;
  const owedCount = rows.length - metCount;
  const firstOwed = rows.find((r) => !r.met);

  if (!inventFenceHeld) {
    return {
      stamp: P0_GA_EXIT_READINESS_STAMP,
      posture: "A_ga_with_deferrals",
      gaDeferAckRetained,
      gaClaimable: false,
      gaClaimableInvent: false,
      askEnv: false,
      rows,
      metCount,
      owedCount,
      classification: "Blocked",
      blockReason: "ga_claimable_invent",
      detail: "P0 Blocked · gaClaimable invent refused",
    };
  }

  if (firstOwed) {
    const blockReason = ({
      stranger_cold_run: "cold_run",
      soft_l3_remount: "remount",
      carriers_honest: "carriers",
      continuity_ga: "continuity",
      media_voice_sfu_defer: "media",
      daily_depth: "daily_depth",
      non_claims_locked: "non_claims",
    } as const)[firstOwed.id];

    return {
      stamp: P0_GA_EXIT_READINESS_STAMP,
      posture: "A_ga_with_deferrals",
      gaDeferAckRetained,
      gaClaimable: false,
      gaClaimableInvent: false,
      askEnv: false,
      rows,
      metCount,
      owedCount,
      classification: "Blocked",
      blockReason,
      detail: `P0 Blocked · ${firstOwed.id} · ${firstOwed.detail} · gaClaimable false`,
    };
  }

  if (GA_CLAIMABLE === true) {
    return {
      stamp: P0_GA_EXIT_READINESS_STAMP,
      posture: "A_ga_with_deferrals",
      gaDeferAckRetained,
      gaClaimable: true,
      gaClaimableInvent: false,
      askEnv: false,
      rows,
      metCount,
      owedCount,
      classification: "GaClaimableLanded",
      blockReason: "none",
      detail:
        "P0 GaClaimableLanded · bar §1 green under GA-defer ACK · named flip · Soft invent false · Olm/SFU/Company-DC deferred",
    };
  }

  return {
    stamp: P0_GA_EXIT_READINESS_STAMP,
    posture: "A_ga_with_deferrals",
    gaDeferAckRetained,
    gaClaimable: false,
    gaClaimableInvent: false,
    askEnv: false,
    rows,
    metCount,
    owedCount,
    classification: "ReadyForMaintainerFlipAsk",
    blockReason: "none",
    detail:
      "P0 ReadyForMaintainerFlipAsk · bar §1 green under GA-defer ACK · gaClaimable false · ≠ invent GA · named flip ask owed",
  };
};
