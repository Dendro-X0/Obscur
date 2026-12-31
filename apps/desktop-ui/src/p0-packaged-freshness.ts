/**
 * P0.3 — Packaged freshness discipline before any L4 / cold reconfirm.
 * Named ask: `P0.3 packaged freshness` / `go` after gaClaimable flip.
 * Soft invent false · ≠ invent packaged L4 Pass · ≠ ENV nag.
 */

export const P0_PACKAGED_FRESHNESS_STAMP = "p0-packaged-freshness" as const;
export const P0_PACKAGED_FRESHNESS_NAMED_ASK = "P0.3 packaged freshness" as const;
export const P0_PACKAGED_FRESHNESS_DATE = "2026-12-29" as const;
export const P0_PACKAGED_FRESHNESS_PROOF_GATE =
  "verify:p0-packaged-freshness" as const;
export const P0_PACKAGED_FRESHNESS_OWNER =
  "apps/desktop-ui/src/p0-packaged-freshness.ts" as const;
export const P0_PACKAGED_FRESHNESS_LIB =
  "scripts/lib/packaged-exe-freshness.mjs" as const;
export const P0_PACKAGED_FRESHNESS_ENSURE =
  "scripts/ensure-latest-packaged-exe.mjs" as const;
export const P0_PACKAGED_FRESHNESS_TIP =
  "docs/handoffs/session-checkpoint-2026-12-29-p0-packaged-freshness.md" as const;
export const P0_PACKAGED_FRESHNESS_STANDARD =
  "docs/program/testing-latest-build-standard-2026-12.md" as const;
export const P0_PACKAGED_FRESHNESS_PLAN =
  "docs/program/production-public-release-plan-2026-12.md" as const;

export const P0_PACKAGED_FRESHNESS_SOFT_INVENT = false as const;
export const P0_PACKAGED_FRESHNESS_L4_INVENT = false as const;
export const P0_PACKAGED_FRESHNESS_ASK_ENV = false as const;
/** Discipline Landed · exe currency is a gate result, not L4 Pass. */
export const P0_PACKAGED_FRESHNESS_DISCIPLINE_CLAIMABLE = true as const;

export const P0_PACKAGED_FRESHNESS_COMMANDS = [
  "pnpm test:packaged-exe-freshness",
  "pnpm test:ensure-latest-packaged:check",
  "pnpm test:ensure-latest-packaged",
  "pnpm desktop:build:exe",
] as const;

export const P0_PACKAGED_FRESHNESS_PARENTS = [
  "ga-claimable",
  "testing-latest-build-standard",
  "dev-prod-parity-law",
  "dcs2-packaged-freshness",
] as const;
