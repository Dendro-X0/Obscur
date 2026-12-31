/**
 * GA1a — empty / thread-empty product face.
 * ≠ MainShell dump · ≠ invent Pass · Soft L3 remount PAUSED · gaClaimable false.
 */

export const GA1A = true as const;
export const GA1A_PASS_INVENT = false as const;
export const GA1A_MAIN_SHELL_DUMP = false as const;
export const GA1A_GA_CLAIMABLE = false as const;

export const GA1A_NAMED_ASK = "GA1a empty thread product" as const;
export const GA1A_PROOF_GATE = "verify:ga1a" as const;
export const GA1A_OWNER =
  "apps/desktop-ui/src/private-trust/chrome/EmptyThreadView.tsx" as const;
export const GA1A_STAMP = "ga1a" as const;

export const GA1A_SURFACES = [
  "empty-thread-surface--ga1a",
  "messenger.empty",
] as const;
