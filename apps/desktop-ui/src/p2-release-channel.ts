/**
 * P2.1 — Remaster release channel + versioning discipline.
 * Soft invent false · ≠ invent published cut / GitHub Release from tip · ≠ ENV nag.
 */

export const P2_RELEASE_CHANNEL_STAMP = "p2-release-channel" as const;
export const P2_RELEASE_CHANNEL_NAMED_ASK = "P2.1 release channel" as const;
export const P2_RELEASE_CHANNEL_DATE = "2026-12-29" as const;
export const P2_RELEASE_CHANNEL_PROOF_GATE =
  "verify:p2-release-channel" as const;
export const P2_RELEASE_CHANNEL_OWNER =
  "apps/desktop-ui/src/p2-release-channel.ts" as const;
export const P2_RELEASE_CHANNEL_LAW =
  "docs/program/remaster-release-channel-2026-12.md" as const;
export const P2_RELEASE_CHANNEL_NEXT_CUT =
  "docs/releases/next-remaster-cut-plan.md" as const;
export const P2_RELEASE_CHANNEL_TIP =
  "docs/handoffs/session-checkpoint-2026-12-29-p2-release-channel.md" as const;
export const P2_RELEASE_CHANNEL_VERSION_JSON = "version.json" as const;

export const P2_RELEASE_CHANNEL_SOFT_INVENT = false as const;
export const P2_RELEASE_CHANNEL_SOFT_L3_FIXED_INVENT = false as const;
export const P2_RELEASE_CHANNEL_PUBLISH_INVENT = false as const;
export const P2_RELEASE_CHANNEL_ASK_ENV = false as const;
/** Discipline Landed · next GitHub cut still named ask. */
export const P2_RELEASE_CHANNEL_DISCIPLINE_CLAIMABLE = true as const;
export const P2_RELEASE_CHANNEL_NEXT_CUT_PUBLISHED = false as const;

/** Last published pin (must match version.json releaseTag). */
export const P2_RELEASE_CHANNEL_LAST_PUBLISHED_TAG =
  "2.0.0-beta.14" as const;
export const P2_RELEASE_CHANNEL_PACKAGE_TREE = "2.0.0" as const;
export const P2_RELEASE_CHANNEL_MARKETING = "beta" as const;

export const P2_RELEASE_CHANNEL_COMMANDS = [
  "pnpm test:ensure-latest-packaged:check",
  "pnpm desktop:package",
  "pnpm desktop:update-channel:publish",
  "pnpm -C apps/desktop-ui run verify:p2-release-channel",
] as const;

export const P2_RELEASE_CHANNEL_SEQUENCE = [
  "named_cut_ask",
  "freshness_green",
  "cold_run_class",
  "notes_match_ga_defer",
  "desktop_package",
  "pin_version_json",
  "tag_and_github",
] as const;

export const P2_RELEASE_CHANNEL_PARENTS = [
  "p0-packaged-freshness",
  "p2-stranger-cold-run",
  "ga-claimable",
  "testing-latest-build-standard",
  "production-public-release-plan",
] as const;
