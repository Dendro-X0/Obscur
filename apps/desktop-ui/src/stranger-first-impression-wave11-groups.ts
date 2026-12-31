/**
 * SFI11 — stranger Groups residual · Soft L3 / multiparty / SFU invent laundry demoted on demoFace.
 * Parent: SFI10 Auth · GA live reopen Blocked retained · ≠ invent Soft L3 · ≠ invent gaClaimable · ≠ SFU Pass.
 */

export const STRANGER_FIRST_IMPRESSION_WAVE11_GROUPS = true as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_SOFT_L3_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_BOT_LAB_LEAK = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_GA10_STAMP_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_CONTINUITY_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_MULTIPARTY_SYNC_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_SFU_VIDEO_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_MAIN_SHELL_DUMP = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_INVENT_CONTACTS = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_GA_CLAIMABLE_INVENT = false as const;

export const STRANGER_FIRST_IMPRESSION_WAVE11_NAMED_ASK =
  "stranger first impression Wave 11 Groups" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_PROOF_GATE =
  "verify:stranger-first-impression-wave11" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_OWNER =
  "apps/desktop-ui/src/groups/GroupsDoor.tsx" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE11_STAMP = "sfi11" as const;

export const STRANGER_FIRST_IMPRESSION_WAVE11_SURFACES = [
  "groups-door--sfi11",
  "groups-door--stranger",
] as const;

export const STRANGER_FIRST_IMPRESSION_WAVE11_PARENTS = [
  "stranger-first-impression-wave10-auth",
  "session-checkpoint-2026-12-13-ga-live-reopen-blocked-operator",
] as const;

/** Lab invent laundry segments stripped from Groups status lines on stranger face. */
const GROUPS_INVENT_LAUNDRY_SEGMENTS: ReadonlyArray<RegExp> = [
  /\s*·\s*Soft L3 invent not claimed/gi,
  /\s*·\s*Soft L3 Fixed not claimed/gi,
  /\s*·\s*Soft L3 paused/gi,
  /\s*·\s*multiparty sync Pass not claimed/gi,
  /\s*·\s*≠ multiparty sync Pass/gi,
  /\s*·\s*SFU video Pass not claimed/gi,
  /\s*·\s*≠ SFU video Pass/gi,
  /\s*·\s*≠ Continuity invent/gi,
  /\s*·\s*Continuity invent not claimed/gi,
  /\s*·\s*≠ push invent/gi,
  /\s*·\s*≠ peer remote archive/gi,
  /\s*·\s*≠ peer share invent/gi,
  /\s*·\s*≠ cloud notes invent/gi,
  /\s*·\s*≠ cloud search invent/gi,
  /\s*·\s*≠ draft sync Pass/gi,
  /\s*·\s*≠ delivered invent/gi,
  /\s*·\s*≠ live mesh/gi,
  /\s*·\s*live invite wire not claimed/gi,
  /\s*·\s*live relay bind \/ Quiet publish Pass not claimed/gi,
];

/**
 * SFI11 — demote Soft L3 / multiparty / SFU invent laundry from Groups status lines.
 * Lab path (`strangerFace` false) keeps full invent honesty.
 */
export const demoteGroupsInventLaundry = (
  line: string,
  strangerFace: boolean,
): string => {
  if (!strangerFace) {
    return line;
  }
  let out = line;
  for (const re of GROUPS_INVENT_LAUNDRY_SEGMENTS) {
    out = out.replace(re, "");
  }
  return out.replace(/\s{2,}/g, " ").replace(/\s*·\s*$/g, "").trim();
};
