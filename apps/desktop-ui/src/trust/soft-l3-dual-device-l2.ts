/**
 * R9c / Soft L3 contact — Soft L3 dual-device L2 artifact reader.
 * Local remaster peer-demote L2 ≠ Soft L3 mesh L2 ≠ Soft L3 Fixed / contact Pass.
 */

export type SoftL3DualDeviceL2Artifact = Readonly<{
  verdict?: string;
  localPeerDemoteL2Pass?: boolean;
  localSoftL3ContactL2Pass?: boolean;
  dualDeviceSoftL3L2Pass?: boolean;
  softL3ContactDualDeviceL2Pass?: boolean;
  softL3FixedClaimable?: boolean;
  softL3ContactClaimable?: boolean;
}>;

export const softL3LocalPeerDemoteL2Met = (
  artifact: SoftL3DualDeviceL2Artifact | null | undefined,
): boolean => (
  artifact?.localPeerDemoteL2Pass === true
  && (artifact.verdict === "Pass" || artifact.verdict === "LocalPass")
);

export const softL3LocalContactL2Met = (
  artifact: SoftL3DualDeviceL2Artifact | null | undefined,
): boolean => (
  artifact?.localSoftL3ContactL2Pass === true
  && (artifact.verdict === "Pass" || artifact.verdict === "LocalPass")
);

/** Soft L3 Fixed proof bar — mesh dual-device only. */
export const softL3DualDeviceMeshL2Met = (
  artifact: SoftL3DualDeviceL2Artifact | null | undefined,
): boolean => (
  artifact?.dualDeviceSoftL3L2Pass === true && artifact.verdict === "Pass"
);

/** Soft L3 contact mesh bar — leave→demote→pending→accept on Soft L3 exclusive. */
export const softL3ContactDualDeviceMeshL2Met = (
  artifact: SoftL3DualDeviceL2Artifact | null | undefined,
): boolean => (
  artifact?.softL3ContactDualDeviceL2Pass === true && artifact.verdict === "Pass"
);

export const softL3FixedMarketingClaimable = (
  artifact: SoftL3DualDeviceL2Artifact | null | undefined,
): boolean => (
  softL3DualDeviceMeshL2Met(artifact) && artifact?.softL3FixedClaimable === true
);

export const softL3ContactMarketingClaimable = (
  artifact: SoftL3DualDeviceL2Artifact | null | undefined,
): boolean => (
  softL3ContactDualDeviceMeshL2Met(artifact) && artifact?.softL3ContactClaimable === true
);
