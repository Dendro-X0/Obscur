/**
 * P2.3 — Support / crash / update surface (minimum public path).
 * Soft invent false · no lab jargon on demo face · ≠ invent crash telemetry / updater Pass.
 */

export const P2_SUPPORT_SURFACE_STAMP = "p2-support-surface" as const;
export const P2_SUPPORT_SURFACE_NAMED_ASK = "P2.3 support surface" as const;
export const P2_SUPPORT_SURFACE_DATE = "2026-12-29" as const;
export const P2_SUPPORT_SURFACE_PROOF_GATE =
  "verify:p2-support-surface" as const;
export const P2_SUPPORT_SURFACE_OWNER =
  "apps/desktop-ui/src/p2-support-surface.ts" as const;
export const P2_SUPPORT_SURFACE_PANEL =
  "apps/desktop-ui/src/settings/SupportSurfacePanel.tsx" as const;
export const P2_SUPPORT_SURFACE_TIP =
  "docs/handoffs/session-checkpoint-2026-12-29-p2-support-surface.md" as const;
export const P2_SUPPORT_SURFACE_PLAN =
  "docs/program/production-public-release-plan-2026-12.md" as const;

export const P2_SUPPORT_SURFACE_SOFT_INVENT = false as const;
export const P2_SUPPORT_SURFACE_SOFT_L3_FIXED_INVENT = false as const;
export const P2_SUPPORT_SURFACE_CRASH_TELEMETRY_INVENT = false as const;
export const P2_SUPPORT_SURFACE_UPDATER_PASS_INVENT = false as const;
export const P2_SUPPORT_SURFACE_LAB_JARGON_ON_DEMO = false as const;
export const P2_SUPPORT_SURFACE_ASK_ENV = false as const;
export const P2_SUPPORT_SURFACE_CLAIMABLE = true as const;

export const P2_SUPPORT_SURFACE_CARDS = [
  "version",
  "limitations",
  "updates",
  "help",
  "recovery",
] as const;

export const P2_SUPPORT_SURFACE_SECTION_ID = "support" as const;

export const P2_SUPPORT_SURFACE_PARENTS = [
  "p2-release-channel",
  "p2-stranger-cold-run",
  "ga-claimable",
  "stranger-first-impression-law",
] as const;
