/**
 * SFU video tip — remaster Settings Calls SFU product path.
 * Named ask `SFU video tip` · sfuVideoClaimable stays false · ≠ invent SFU video Pass.
 */

export const SFU_VIDEO_PRODUCT_PATH_TIP = true as const;

export const SFU_VIDEO_PRODUCT_PATH_WIRED = true as const;

/** Never invent from this tip. */
export const SFU_VIDEO_CLAIMABLE = false as const;
export const SFU_VIDEO_PASS_CLAIMABLE = false as const;
export const SFU_VIDEO_E2EE_CONFERENCE_CLAIMABLE = false as const;
export const SFU_VIDEO_CAMERA_L3_CLAIMABLE = false as const;
export const SFU_VIDEO_MULTIPARTY_SYNC_CLAIMABLE = false as const;

export const SFU_VIDEO_TIP_NAMED_ASK = "SFU video tip" as const;
export const SFU_VIDEO_TIP_PROOF_GATE = "verify:sfu-video-tip" as const;
export const SFU_VIDEO_TIP_NEXT_CUT_ID = "NAMED-ASK" as const;
export const SFU_VIDEO_TIP_OWNER =
  "apps/desktop-ui/src/voice/SfuHonestyPanel.tsx" as const;
