/**
 * P2.2 — Packaged stranger cold-run reconfirm (named ask).
 * Soft invent false · ≠ invent Soft L3 Fixed · ≠ vite-lab Pass invent · ≠ ENV nag.
 * Peer DM delivery invent false on single cold profile · gaClaimable retained prior.
 */

export const P2_STRANGER_COLD_RUN_STAMP = "p2-stranger-cold-run" as const;
export const P2_STRANGER_COLD_RUN_NAMED_ASK = "P2.2 stranger cold-run" as const;
export const P2_STRANGER_COLD_RUN_DATE = "2026-12-29" as const;
export const P2_STRANGER_COLD_RUN_PROOF_GATE =
  "verify:p2-stranger-cold-run" as const;
export const P2_STRANGER_COLD_RUN_OWNER =
  "apps/desktop-ui/src/p2-stranger-cold-run.ts" as const;
export const P2_STRANGER_COLD_RUN_SOAK =
  "scripts/p22-stranger-cold-run-soak.mjs" as const;
export const P2_STRANGER_COLD_RUN_TIP =
  "docs/handoffs/session-checkpoint-2026-12-29-p2-stranger-cold-run.md" as const;
export const P2_STRANGER_COLD_RUN_SOAK_TIP =
  "docs/handoffs/p22-stranger-cold-run-soak-latest.md" as const;
export const P2_STRANGER_COLD_RUN_PLAN =
  "docs/program/production-public-release-plan-2026-12.md" as const;
export const P2_STRANGER_COLD_RUN_PARENT_FRESHNESS =
  "docs/handoffs/session-checkpoint-2026-12-29-p0-packaged-freshness.md" as const;

export const P2_STRANGER_COLD_RUN_SOFT_INVENT = false as const;
export const P2_STRANGER_COLD_RUN_SOFT_L3_FIXED_INVENT = false as const;
export const P2_STRANGER_COLD_RUN_VITE_LAB_PASS_INVENT = false as const;
export const P2_STRANGER_COLD_RUN_PEER_DM_DELIVERY_INVENT = false as const;
export const P2_STRANGER_COLD_RUN_ASK_ENV = false as const;
/** Discipline Landed after soak green · ≠ re-stamp GA10_COLD_RUN_CLAIMABLE. */
export const P2_STRANGER_COLD_RUN_RECONFIRM_CLAIMABLE = true as const;

export const P2_STRANGER_COLD_RUN_COMMANDS = [
  "pnpm test:ensure-latest-packaged:check",
  "node scripts/p22-stranger-cold-run-soak.mjs",
  "pnpm -C apps/desktop-ui run verify:p2-stranger-cold-run",
] as const;

export const P2_STRANGER_COLD_RUN_DOORS = [
  "create_or_unlock",
  "chats_dm_face",
  "network_trust",
  "files",
  "settings",
] as const;

export const P2_STRANGER_COLD_RUN_PARENTS = [
  "p0-packaged-freshness",
  "ga10-packaged-stranger-cold-run",
  "ga-claimable",
  "testing-latest-build-standard",
  "dev-prod-parity-law",
] as const;
