/**
 * M4b — Continuity live restore L3 artifact reader.
 * Local R6c L2 ≠ live remaster/Tauri L3 · Continuity Pass tip ≠ M4b L3 Pass.
 */

export type ContinuityLiveRestoreL3Artifact = Readonly<{
  verdict?: string;
  liveRestoreL3Pass?: boolean;
  continuityLiveL3Claimable?: boolean;
  carrierFile?: boolean;
  carrierM4Transfer?: boolean;
}>;

/** True only when soak artifact records live restore L3 Pass. */
export const continuityLiveRestoreL3Met = (
  artifact: ContinuityLiveRestoreL3Artifact | null | undefined,
): boolean => (
  artifact?.liveRestoreL3Pass === true && artifact.verdict === "Pass"
);

/**
 * Marketing M4b L3 stays false until live L3 Pass + named ask env on artifact.
 */
export const continuityLiveL3MarketingClaimable = (
  artifact: ContinuityLiveRestoreL3Artifact | null | undefined,
): boolean => (
  continuityLiveRestoreL3Met(artifact) && artifact?.continuityLiveL3Claimable === true
);
