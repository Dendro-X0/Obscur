/**
 * camera/live SFU L3 tip — remaster prove path wired.
 * Path Landed ≠ SFU video Pass · sfuVideoClaimable stays false.
 */

export const CAMERA_LIVE_SFU_L3_TIP = true as const;

/** Tip path Landed · marketing/L3 Pass evidence not claimed. */
export const CAMERA_LIVE_SFU_L3_PATH_WIRED = true as const;
export const CAMERA_LIVE_SFU_L3_PASS_CLAIMABLE = false as const;
export const CAMERA_LIVE_SFU_L3_SFU_VIDEO_CLAIMABLE = false as const;

export const CAMERA_LIVE_SFU_L3_NAMED_ASK = "camera/live SFU L3" as const;
export const CAMERA_LIVE_SFU_L3_PROOF_GATE = "verify:camera-live-sfu-l3-tip" as const;
export const CAMERA_LIVE_SFU_L3_NEXT_CUT_ID = "NAMED-ASK" as const;
export const CAMERA_LIVE_SFU_L3_OWNER =
  "apps/desktop-ui/src/voice/SfuHonestyPanel.tsx" as const;
