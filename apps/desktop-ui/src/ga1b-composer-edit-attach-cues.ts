/**
 * GA1b — composer edit + pending-attach product cues.
 * ≠ edit sync Pass · ≠ media upload Pass · Soft L3 remount PAUSED · gaClaimable false.
 */

export const GA1B = true as const;
export const GA1B_PASS_INVENT = false as const;
export const GA1B_EDIT_SYNC_PASS = false as const;
export const GA1B_MEDIA_UPLOAD_PASS = false as const;
export const GA1B_MAIN_SHELL_DUMP = false as const;
export const GA1B_GA_CLAIMABLE = false as const;

export const GA1B_NAMED_ASK = "GA1b composer edit attach cues" as const;
export const GA1B_PROOF_GATE = "verify:ga1b" as const;
export const GA1B_OWNER =
  "apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx" as const;
export const GA1B_STAMP = "ga1b" as const;

export const GA1B_SURFACES = [
  "messenger.composer",
  "composer-editing-cue",
  "composer-pending-count",
] as const;
