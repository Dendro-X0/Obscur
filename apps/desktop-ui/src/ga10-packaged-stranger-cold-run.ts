/**
 * GA10 — packaged stranger cold-run (client + packaging bar).
 * GA10b — limitations aligned · freshness honesty wired.
 * GA10d — reopen Ready · freshness green · cold-run observed.
 * GA10e — named Pass stamp · `GA10_COLD_RUN_CLAIMABLE` true · gaClaimable false.
 * ≠ invent gaClaimable · ≠ stale exe Pass · ≠ ENV ask.
 */

export const GA10 = true as const;
export const GA10_PASS_INVENT = false as const;
export const GA10_COLD_RUN_CLAIMABLE = true as const;
export const GA10_OPERATOR_COLD_RUN_PASS_INVENT = false as const;
export const GA10_GA_CLAIMABLE = false as const;
export const GA10_MAIN_SHELL_DUMP = false as const;
export const GA10_ENV_ASK = false as const;
export const GA10_STALE_EXE_PASS_INVENT = false as const;

/** GA10b Landed — presenter sheet + Settings freshness honesty. */
export const GA10_LIMITATIONS_ALIGNED = true as const;
export const GA10_FRESHNESS_HONESTY_WIRED = true as const;

/** GA10d reopen — freshness + packaged cold-run eyes. */
export const GA10D_STAMP = "ga10d" as const;
export const GA10_PACKAGED_FRESHNESS_GREEN = true as const;
export const GA10_PACKAGED_EVIDENCE_READY = true as const;
export const GA10_REOPEN_CLASSIFICATION = "Ready" as const;
export const GA10_REOPEN_BLOCK_REASON = "none" as const;
export const GA10_PASS_STAMP_REFUSED = false as const;
export const GA10C_STAMP = "ga10c" as const;
export const GA10C_PASS_STAMP_REFUSED = false as const;
export const GA10C_CLASSIFICATION = GA10_REOPEN_CLASSIFICATION;
export const GA10C_BLOCK_REASON = GA10_REOPEN_BLOCK_REASON;
export const GA10C_TIP =
  "docs/handoffs/ga10-packaged-cold-run-pass-latest.md" as const;
export const GA10C_CLAIM_CHECKLIST_HONESTY = true as const;

export const GA10E_STAMP = "ga10e" as const;
export const GA10_PASS_STAMP = "ga10e" as const;
export const GA10_NAMED_ASK = "GA10 Pass stamp" as const;
export const GA10_PROOF_GATE = "verify:ga10" as const;
export const GA10_OWNER = "apps/desktop-ui/src/shell/operator-cold-run.ts" as const;
export const GA10_STAMP = "ga10" as const;
export const GA10B_STAMP = "ga10b" as const;

/** Thin faces already present (≠ invent gaClaimable). */
export const GA10_THIN_FACES_RETAINED = [
  "shell/operator-cold-run evaluateOperatorColdRun",
  "shell/DemoFaceHonestyPanel",
  "docs/program/testing-latest-build-standard-2026-12",
  "scripts/operator-tagged-build-cold-run.mjs",
] as const;

/** GA10b landed faces. */
export const GA10B_LANDED = [
  "docs/program/obscur-v2-known-limitations.md GA bar section",
  "shell/ga10-limitations-freshness-honesty",
  "shell/Ga10LimitationsHonestyPanel",
] as const;

/** GA10d reopen + GA10e stamp faces. */
export const GA10C_LANDED = [
  "docs/handoffs/ga10-packaged-cold-run-pass-latest.md Pass tip",
  "session-checkpoint-2026-12-13-stranger-live-ga10-reopen.md",
  "session-checkpoint-2026-12-13-ga10-pass-stamp.md",
  "claim checklist honesty · gaClaimable false",
] as const;

/** Depth owed cleared under GA10e named stamp. */
export const GA10_DEPTH_OWED = [] as const;

/** GA marketing exit honesty — still false. */
export const GA10_GA_CLAIM_CHECKLIST = [
  { id: "GA10", status: "CLOSED · GA10e Pass · coldRunClaimable true · gaClaimable false" },
  { id: "GA4", status: "GA-defer (ACK) · PARKED · olmClaimable false" },
  { id: "GA5", status: "GA-defer (ACK) · PARKED · sfuVideoClaimable false" },
  { id: "GA6", status: "GA-defer (ACK) · PARKED" },
  { id: "gaClaimable", status: "false" },
] as const;

export const GA10_SURFACES = [
  "ga10-packaged-stranger-cold-run",
  "operator-cold-run",
  "GA10_COLD_RUN_CLAIMABLE",
  "Ga10LimitationsHonestyPanel",
  "ga10e-pass-stamp",
] as const;

export type Ga10ColdRunReadiness = Readonly<{
  thinFacesPresent: boolean;
  limitationsAligned: boolean;
  packagedEvidenceReady: boolean;
  classification: "Ready" | "Blocked";
  blockReason: "depth" | "operator" | "none";
  coldRunClaimable: boolean;
  detail: string;
}>;

/**
 * Pure readiness · coldRunClaimable mirrors named stamp only when Ready.
 */
export const remasterGa10ColdRunReadinessInput = (
  overrides?: Partial<{
    thinFacesPresent: boolean;
    limitationsAligned: boolean;
    packagedEvidenceReady: boolean;
  }>,
): Readonly<{
  thinFacesPresent: boolean;
  limitationsAligned: boolean;
  packagedEvidenceReady: boolean;
}> => ({
  thinFacesPresent: overrides?.thinFacesPresent ?? true,
  limitationsAligned: overrides?.limitationsAligned ?? GA10_LIMITATIONS_ALIGNED,
  packagedEvidenceReady: overrides?.packagedEvidenceReady ?? GA10_PACKAGED_EVIDENCE_READY,
});

/** Observed at GA10d reopen — freshness green · isolated-root packaged cold-run. */
export const GA10D_OBSERVED = {
  thinFacesPresent: true,
  limitationsAligned: true,
  packagedEvidenceReady: true,
} as const;

export const classifyGa10ColdRunReadiness = (params: Readonly<{
  thinFacesPresent: boolean;
  limitationsAligned: boolean;
  packagedEvidenceReady: boolean;
}>): Ga10ColdRunReadiness => {
  if (
    params.thinFacesPresent
    && params.limitationsAligned
    && params.packagedEvidenceReady
  ) {
    return {
      thinFacesPresent: true,
      limitationsAligned: true,
      packagedEvidenceReady: true,
      classification: "Ready",
      blockReason: "none",
      coldRunClaimable: GA10_COLD_RUN_CLAIMABLE,
      detail: GA10_COLD_RUN_CLAIMABLE
        ? "Pass · GA10e named stamp · packaged stranger cold-run · gaClaimable false"
        : "Preflight Ready · GA10 reopen · packaged cold-run observed · Pass stamp still owed · invent false",
    };
  }
  if (params.thinFacesPresent && params.limitationsAligned) {
    return {
      thinFacesPresent: true,
      limitationsAligned: true,
      packagedEvidenceReady: false,
      classification: "Blocked",
      blockReason: "operator",
      coldRunClaimable: false,
      detail:
        "Blocked (operator) · fresh packaged cold-run evidence owed · invent Pass false",
    };
  }
  if (params.thinFacesPresent) {
    return {
      thinFacesPresent: true,
      limitationsAligned: params.limitationsAligned,
      packagedEvidenceReady: params.packagedEvidenceReady,
      classification: "Blocked",
      blockReason: "depth",
      coldRunClaimable: false,
      detail:
        "Blocked (depth) · limitations ↔ GA bar / freshness honesty owed · invent false",
    };
  }
  return {
    thinFacesPresent: false,
    limitationsAligned: params.limitationsAligned,
    packagedEvidenceReady: params.packagedEvidenceReady,
    classification: "Blocked",
    blockReason: "depth",
    coldRunClaimable: false,
    detail: "Blocked (depth) · thin cold-run faces incomplete · invent false",
  };
};
