/**
 * SFI15 — stranger Matrix Settings residual · Olm / Pass invent laundry demoted on demoFace.
 * Parent: SFI14 product i18n · ≠ invent Olm Pass · ≠ invent gaClaimable · ≠ ask ENV.
 */

export const STRANGER_FIRST_IMPRESSION_WAVE15_MATRIX = true as const;
export const STRANGER_FIRST_IMPRESSION_WAVE15_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE15_SOFT_L3_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE15_BOT_LAB_LEAK = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE15_GA10_STAMP_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE15_OLM_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE15_OLM_CLAIMABLE_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE15_MAIN_SHELL_DUMP = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE15_GA_CLAIMABLE_INVENT = false as const;

export const STRANGER_FIRST_IMPRESSION_WAVE15_NAMED_ASK =
  "stranger first impression Wave 15 Matrix" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE15_PROOF_GATE =
  "verify:stranger-first-impression-wave15" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE15_OWNER =
  "apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE15_STAMP = "sfi15" as const;

export const STRANGER_FIRST_IMPRESSION_WAVE15_SURFACES = [
  "matrix-session-door--sfi15",
  "settings-door--sfi15",
] as const;

export const STRANGER_FIRST_IMPRESSION_WAVE15_PARENTS = [
  "stranger-first-impression-wave14-product-i18n",
  "session-checkpoint-2026-12-13-stranger-first-impression-wave14-product-i18n",
] as const;

export const STRANGER_FIRST_IMPRESSION_WAVE15_GALLERY_EMPTY_PRODUCT =
  "No vault media in this filter." as const;

/** Lab invent laundry segments stripped from Matrix status on stranger face. */
const MATRIX_INVENT_LAUNDRY_SEGMENTS: ReadonlyArray<RegExp> = [
  /\s*·\s*≠ Olm Pass/gi,
  /\s*·\s*olmClaimable false/gi,
  /\s*·\s*Matrix promote cleartext Pass/gi,
  /\s*·\s*product path/gi,
  /\s*·\s*dualLoginClaimable false/gi,
  /\s*·\s*≠ dual_login Pass/gi,
  /\s*·\s*Pass bar send probe/gi,
];

/**
 * SFI15 — demote Olm / Matrix Pass invent laundry from status lines on stranger face.
 */
export const demoteMatrixInventLaundry = (
  line: string,
  strangerFace: boolean,
): string => {
  if (!strangerFace) {
    return line;
  }
  let out = line;
  for (const re of MATRIX_INVENT_LAUNDRY_SEGMENTS) {
    out = out.replace(re, "");
  }
  // Standalone invent-only lines collapse to short product cues.
  if (/^Olm product path not wired/i.test(out)) {
    return "Olm product path not available";
  }
  if (/Room id required for Pass bar/i.test(line) || /Room id required for Pass bar/i.test(out)) {
    return "Room id required";
  }
  return out.replace(/\s{2,}/g, " ").replace(/\s*·\s*$/g, "").trim();
};
