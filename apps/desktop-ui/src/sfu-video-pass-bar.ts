/**
 * SFU video Pass bar — named ask `SFU video` after tip.
 * L1 reaffirm · Pass Incomplete (L3 owed) · sfuVideoClaimable stays false.
 */

export const SFU_VIDEO_PASS_BAR = true as const;

export const SFU_VIDEO_PASS_BAR_TIP_RETAINED = true as const;

/** Pass bar defined · marketing Pass not claimable without L3. */
export const SFU_VIDEO_PASS_BAR_CLAIMABLE = false as const;
export const SFU_VIDEO_PASS_BAR_CAMERA_L3 = false as const;
export const SFU_VIDEO_PASS_BAR_E2EE = false as const;
export const SFU_VIDEO_PASS_BAR_MULTIPARTY_SYNC = false as const;
export const SFU_VIDEO_PASS_BAR_LIVE_OPERATOR_L3 = false as const;

export const SFU_VIDEO_PASS_BAR_NAMED_ASK = "SFU video" as const;
export const SFU_VIDEO_PASS_BAR_PROOF_GATE = "verify:sfu-video-pass-bar" as const;
export const SFU_VIDEO_PASS_BAR_NEXT_CUT_ID = "NAMED-ASK" as const;
export const SFU_VIDEO_PASS_BAR_OWNER =
  "apps/desktop-ui/src/voice/SfuHonestyPanel.tsx" as const;
