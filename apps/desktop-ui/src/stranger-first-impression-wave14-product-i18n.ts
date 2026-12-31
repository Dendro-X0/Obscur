/**
 * SFI14 — stranger product i18n residual · Soft L3 / Pass invent demoted from everyday strings.
 * Parent: SFI13 Settings Search·Data · ≠ invent Soft L3 · ≠ invent gaClaimable · ≠ ask ENV.
 */

export const STRANGER_FIRST_IMPRESSION_WAVE14_PRODUCT_I18N = true as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_SOFT_L3_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_BOT_LAB_LEAK = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_GA10_STAMP_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_CONTINUITY_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_PUSH_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_MAIN_SHELL_DUMP = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_GA_CLAIMABLE_INVENT = false as const;

export const STRANGER_FIRST_IMPRESSION_WAVE14_NAMED_ASK =
  "stranger first impression Wave 14 product i18n" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_PROOF_GATE =
  "verify:stranger-first-impression-wave14" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_OWNER =
  "apps/desktop-ui/src/i18n/locales/en.json" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_STAMP = "sfi14" as const;

export const STRANGER_FIRST_IMPRESSION_WAVE14_SURFACES = [
  "settings-door--sfi14",
  "storage-door--sfi14",
  "home-session-door--sfi14",
] as const;

export const STRANGER_FIRST_IMPRESSION_WAVE14_PARENTS = [
  "stranger-first-impression-wave13-settings-search-data",
  "session-checkpoint-2026-12-13-stranger-first-impression-wave13-settings-search-data",
] as const;

export const STRANGER_FIRST_IMPRESSION_WAVE14_NOTIFICATIONS_HONESTY_PRODUCT =
  "Preferences stored on this profile only." as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_NOTIFICATIONS_HONESTY_LAB =
  "Preferences stored on this profile only · push delivery Pass not claimed · ≠ Tor Verified." as const;

export const STRANGER_FIRST_IMPRESSION_WAVE14_HOME_HONESTY_PRODUCT =
  "Saves a local transport endpoint for this profile." as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_HOME_HONESTY_LAB =
  "Saves a local transport endpoint for this profile · Continuity Pass not claimed · Soft L3 invent not claimed · ≠ live remote home invent." as const;

export const STRANGER_FIRST_IMPRESSION_WAVE14_CONTINUITY_EMPTY_HONESTY_PRODUCT =
  "Local Continuity tools on this device." as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_CONTINUITY_EMPTY_HONESTY_LAB =
  "Continuity Pass not claimed · Soft L3 invent not claimed · ≠ Tor Verified." as const;

export const STRANGER_FIRST_IMPRESSION_WAVE14_GROUPS_EMPTY_HONESTY_PRODUCT =
  "Private rooms on this device." as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_GROUPS_EMPTY_HONESTY_LAB =
  "Soft L3 invent not claimed · multiparty sync Pass not claimed · ≠ Tor Verified." as const;

export const STRANGER_FIRST_IMPRESSION_WAVE14_MATRIX_HONESTY_PRODUCT =
  "Sign in to a homeserver on this device. Rooms stay on that account." as const;
export const STRANGER_FIRST_IMPRESSION_WAVE14_MATRIX_HONESTY_LAB =
  "Sign in to a homeserver on this device. Rooms stay on that account. Encrypted Matrix (Olm) is not claimable on this release." as const;

export const STRANGER_FIRST_IMPRESSION_WAVE14_QUARANTINE_REFRESHED_PRODUCT =
  "Quarantine list refreshed" as const;

/** Soft L3 / AV invent segments stripped from Files status on stranger face. */
const FILES_INVENT_LAUNDRY_SEGMENTS: ReadonlyArray<RegExp> = [
  /\s*·\s*Soft L3 invent not claimed/gi,
  /\s*·\s*Soft L3 Fixed not claimed/gi,
  /\s*·\s*Soft L3 paused/gi,
  /\s*·\s*≠ AV invent/gi,
  /\s*·\s*≠ AV/gi,
  /\s*·\s*AV Pass not claimed/gi,
  /\s*·\s*≠ DHT invent/gi,
  /\s*·\s*productionDhtPass false/gi,
  /\s*·\s*≠ Continuity invent/gi,
  /\s*·\s*Continuity Pass not claimed/gi,
  /\s*·\s*no system auto-open/gi,
];

export const demoteFilesInventLaundry = (
  line: string,
  strangerFace: boolean,
): string => {
  if (!strangerFace) {
    return line;
  }
  let out = line;
  for (const re of FILES_INVENT_LAUNDRY_SEGMENTS) {
    out = out.replace(re, "");
  }
  return out.replace(/\s{2,}/g, " ").replace(/\s*·\s*$/g, "").trim();
};
