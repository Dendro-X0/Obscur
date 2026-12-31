/**
 * R6c — dual-device Continuity L2 artifact reader (node/CI).
 * Local file+M4 Pass ≠ Continuity Pass marketing · browser door stays owed unless override.
 */

export type ContinuityDualDeviceL2Artifact = Readonly<{
  verdict?: string;
  dualDeviceL2Pass?: boolean;
  continuityPassClaimable?: boolean;
}>;

/** True only when soak artifact explicitly records dual-device L2 Pass. */
export const continuityDualDeviceL2Met = (
  artifact: ContinuityDualDeviceL2Artifact | null | undefined,
): boolean => (
  artifact?.dualDeviceL2Pass === true && artifact.verdict === "Pass"
);

/**
 * Marketing Continuity Pass stays false even when dual-device L2 Pass artifact exists.
 * Requires a separate named Pass ask / handoff claim.
 */
export const continuityPassMarketingClaimable = (
  artifact: ContinuityDualDeviceL2Artifact | null | undefined,
): boolean => (
  continuityDualDeviceL2Met(artifact) && artifact?.continuityPassClaimable === true
);
