/**
 * GA10b — limitations ↔ GA bar + packaged freshness honesty (client-safe).
 * GA10e — named Pass stamp may set coldRunClaimable when freshness + evidence Ready.
 * ≠ invent gaClaimable · ≠ stale exe Pass · ≠ ENV ask.
 */

export const GA10B_STAMP = "ga10b" as const;

export const GA10_LIMITATIONS_DOC =
  "docs/program/obscur-v2-known-limitations.md" as const;

export const GA10_FRESHNESS_STANDARD_DOC =
  "docs/program/testing-latest-build-standard-2026-12.md" as const;

export const GA10_FRESHNESS_LIB =
  "scripts/lib/packaged-exe-freshness.mjs" as const;

/** Presenter GA bar snapshot — mirrors checklist + GA-defer ACK · invent false. */
export const GA10_GA_BAR_ROWS = [
  { band: "GA0–GA3", status: "CLOSED / Landed · Soft invent false" },
  {
    band: "GA4 / GA5 / GA6",
    status: "GA-defer (ACK) · live PARKED · ≠ ENV nag · invent Pass false",
  },
  { band: "GA7–GA9", status: "CLOSED · claimables true · Soft invent false" },
  {
    band: "GA10",
    status:
      "GA10e Pass · coldRunClaimable true · band invent GA false · stale exe refused",
  },
  {
    band: "gaClaimable",
    status: "true · named flip tip · Soft invent false · Olm/SFU/Company-DC deferred",
  },
] as const;

export type Ga10FreshnessHonestyInput = Readonly<{
  /** Operator-reported: packaged exe freshness gate green. */
  packagedExeFresh?: boolean;
  /** Operator-reported: release-exe cold-run evidence present. */
  packagedEvidenceReady?: boolean;
  /** Named GA10e Pass stamp (never invent from Ready alone). */
  namedPassStamp?: boolean;
}>;

export type Ga10FreshnessHonesty = Readonly<{
  stamp: typeof GA10B_STAMP;
  limitationsAligned: true;
  freshnessRule: string;
  labHonesty: string;
  strangerHonesty: string;
  staleExePassInvent: false;
  coldRunClaimable: boolean;
  blockReason: "none" | "operator";
}>;

export const remasterGa10FreshnessHonesty = (
  input?: Ga10FreshnessHonestyInput,
): Ga10FreshnessHonesty => {
  const packagedExeFresh = input?.packagedExeFresh === true;
  const packagedEvidenceReady = input?.packagedEvidenceReady === true;
  const namedPassStamp = input?.namedPassStamp === true;
  const operatorReady = packagedExeFresh && packagedEvidenceReady;
  const coldRunClaimable = operatorReady && namedPassStamp;

  return {
    stamp: GA10B_STAMP,
    limitationsAligned: true,
    freshnessRule:
      "Packaged cold-run Pass requires freshness gate green vs remaster sources — stale beta exe refused",
    labHonesty: coldRunClaimable
      ? "GA10e Pass · limitations aligned · freshness green · named stamp · gaClaimable false"
      : operatorReady
        ? "GA10b · limitations aligned · freshness green reported · invent Pass false · named stamp still owed"
        : "GA10b · limitations aligned · freshness honesty wired · Blocked (operator) until fresh packaged evidence · invent Pass false",
    strangerHonesty: operatorReady
      ? "This install matches the current build. Product limits are listed in Known limitations."
      : "Use a current installer. Do not treat an old beta build as today’s product. Limits are listed honestly.",
    staleExePassInvent: false,
    coldRunClaimable,
    blockReason: operatorReady ? "none" : "operator",
  };
};
