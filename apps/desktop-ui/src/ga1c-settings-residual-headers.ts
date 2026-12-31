/**
 * GA1c — Settings residual section headers (Tor/Calls/Search/Matrix) via t().
 * ≠ Tor Verified · ≠ Olm Pass · Soft L3 remount PAUSED · gaClaimable false.
 */

export const GA1C = true as const;
export const GA1C_PASS_INVENT = false as const;
export const GA1C_TOR_VERIFIED = false as const;
export const GA1C_OLM_PASS = false as const;
export const GA1C_MAIN_SHELL_DUMP = false as const;
export const GA1C_GA_CLAIMABLE = false as const;

export const GA1C_NAMED_ASK = "GA1c settings residual headers" as const;
export const GA1C_PROOF_GATE = "verify:ga1c" as const;
export const GA1C_OWNER = "apps/desktop-ui/src/settings/SettingsDoor.tsx" as const;
export const GA1C_STAMP = "ga1c" as const;

export const GA1C_SURFACES = [
  "settings.matrix",
  "settings.tor",
  "settings.calls",
  "settings.search",
] as const;
