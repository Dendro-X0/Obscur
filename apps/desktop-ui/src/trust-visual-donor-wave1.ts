/**
 * Trust visual-donor Wave 1 — migrate PWA/conversation-row shells · ports stay remaster.
 * ≠ invent aesthetic · ≠ MainShell dump · ≠ @/app/features · ≠ Soft L3 invent.
 */

export const TRUST_VISUAL_DONOR_WAVE1 = true as const;
export const TRUST_VISUAL_DONOR_WAVE1_PASS_INVENT = false as const;
export const TRUST_VISUAL_DONOR_WAVE1_MAIN_SHELL_DUMP = false as const;
export const TRUST_VISUAL_DONOR_WAVE1_INVENT_AESTHETIC = false as const;

export const TRUST_VISUAL_DONOR_WAVE1_NAMED_ASK = "trust-visual-donor-wave1" as const;
export const TRUST_VISUAL_DONOR_WAVE1_PROOF_GATE = "verify:trust-visual-donor-wave1" as const;
export const TRUST_VISUAL_DONOR_WAVE1_OWNER =
  "apps/desktop-ui/src/donor/TrustContactRowSurface.tsx" as const;
export const TRUST_VISUAL_DONOR_WAVE1_STAMP = "tvd1" as const;

export const TRUST_VISUAL_DONOR_WAVE1_SURFACES = [
  "TrustContactRowSurface",
  "TrustDirectoryChromeSurface",
  "trust-door--tvd1",
] as const;
