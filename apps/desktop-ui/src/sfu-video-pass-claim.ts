/**
 * SFU video Pass claim — named ask `Pass claim` after L3 tip.
 * Incomplete (refused) · no live operator L3 · sfuVideoClaimable stays false.
 */

export const SFU_VIDEO_PASS_CLAIM = true as const;

/** Named ask executed · marketing Pass not met. */
export const SFU_VIDEO_PASS_CLAIM_INCOMPLETE = true as const;
export const SFU_VIDEO_PASS_CLAIM_REFUSED = true as const;

/** Always false until live operator + camera L3 Pass evidence exists. */
export const SFU_VIDEO_PASS_CLAIMABLE_STAMP = false as const;
export const SFU_VIDEO_PASS_CLAIM_CAMERA_L3 = false as const;
export const SFU_VIDEO_PASS_CLAIM_LIVE_OPERATOR_L3 = false as const;
export const SFU_VIDEO_PASS_CLAIM_E2EE = false as const;
export const SFU_VIDEO_PASS_CLAIM_MULTIPARTY_SYNC = false as const;
export const SFU_VIDEO_PASS_CLAIM_GA = false as const;

export const SFU_VIDEO_PASS_CLAIM_NAMED_ASK = "Pass claim" as const;
export const SFU_VIDEO_PASS_CLAIM_PROOF_GATE = "verify:sfu-video-pass-claim" as const;
export const SFU_VIDEO_PASS_CLAIM_NEXT_CUT_ID = "NAMED-ASK" as const;
export const SFU_VIDEO_PASS_CLAIM_REASON =
  "live operator SFU L3 absent · tip path ≠ Pass evidence" as const;
export const SFU_VIDEO_PASS_CLAIM_OWNER =
  "apps/desktop-ui/src/voice/SfuHonestyPanel.tsx" as const;
