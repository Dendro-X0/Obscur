/**
 * SFI9 — stranger Chats residual · Soft L3 / sync-Pass invent laundry demoted on demoFace.
 * Parent: SFI8 Voice · GA10e retained · ≠ invent Soft L3 · ≠ invent gaClaimable.
 */

export const STRANGER_FIRST_IMPRESSION_WAVE9_CHATS = true as const;
export const STRANGER_FIRST_IMPRESSION_WAVE9_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE9_SOFT_L3_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE9_BOT_LAB_LEAK = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE9_GA10_STAMP_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE9_CONTINUITY_PASS_INVENT = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE9_MAIN_SHELL_DUMP = false as const;
export const STRANGER_FIRST_IMPRESSION_WAVE9_INVENT_CONTACTS = false as const;

export const STRANGER_FIRST_IMPRESSION_WAVE9_NAMED_ASK =
  "stranger first impression Wave 9 Chats" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE9_PROOF_GATE =
  "verify:stranger-first-impression-wave9" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE9_OWNER =
  "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx" as const;
export const STRANGER_FIRST_IMPRESSION_WAVE9_STAMP = "sfi9" as const;

export const STRANGER_FIRST_IMPRESSION_WAVE9_SURFACES = [
  "pt-home--sfi9",
  "pt-home--stranger",
] as const;

export const STRANGER_FIRST_IMPRESSION_WAVE9_PARENTS = [
  "stranger-first-impression-wave8-voice",
  "session-checkpoint-2026-12-13-ga10-pass-stamp",
] as const;

/** Lab invent laundry segments stripped from Chats status lines on stranger face. */
const CHATS_INVENT_LAUNDRY_SEGMENTS: ReadonlyArray<RegExp> = [
  /\s*·\s*Soft L3 invent not claimed/gi,
  /\s*·\s*Soft L3 Fixed not claimed/gi,
  /\s*·\s*Soft L3 paused/gi,
  /\s*·\s*Continuity invent not claimed/gi,
  /\s*·\s*≠ Continuity invent/gi,
  /\s*·\s*≠ push invent/gi,
  /\s*·\s*≠ peer remote archive/gi,
  /\s*·\s*≠ peer remote wipe/gi,
  /\s*·\s*≠ peer remote delete/gi,
  /\s*·\s*≠ peer remote edit/gi,
  /\s*·\s*≠ peer share invent/gi,
  /\s*·\s*≠ wire star sync/gi,
  /\s*·\s*≠ reaction sync Pass(?:\s*·\s*dual-peer proof unpaid)?/gi,
  /\s*·\s*≠ draft sync Pass/gi,
  /\s*·\s*≠ edit sync Pass/gi,
  /\s*·\s*≠ multiparty reply Pass/gi,
  /\s*·\s*≠ multiparty sync Pass/gi,
  /\s*·\s*≠ cloud notes invent/gi,
  /\s*·\s*≠ cloud search invent/gi,
  /\s*·\s*≠ delivered invent/gi,
  /\s*·\s*≠ AV Pass/gi,
  /\s*·\s*≠ media upload Pass/gi,
  /\s*·\s*dual-peer proof unpaid/gi,
];

/**
 * SFI9 — demote Soft L3 / sync-Pass invent laundry from Chats status lines.
 * Lab path (`strangerFace` false) keeps full invent honesty.
 */
export const demoteChatsInventLaundry = (
  line: string,
  strangerFace: boolean,
): string => {
  if (!strangerFace) {
    return line;
  }
  let out = line;
  for (const re of CHATS_INVENT_LAUNDRY_SEGMENTS) {
    out = out.replace(re, "");
  }
  return out.replace(/\s{2,}/g, " ").replace(/\s*·\s*$/g, "").trim();
};
