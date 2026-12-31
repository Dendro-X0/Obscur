/**
 * R19 — optional Soft L3 mesh L2 artifact injected for readiness chrome.
 * CDP soak may set window.__OBSCUR_SOFT_L3_MESH_L2__ after dual-device Pass evidence.
 * ≠ Soft L3 Fixed marketing claim.
 */

import type { SoftL3DualDeviceL2Artifact } from "./soft-l3-dual-device-l2";

export const SOFT_L3_MESH_L2_WINDOW_KEY = "__OBSCUR_SOFT_L3_MESH_L2__";

type SoftL3MeshL2Window = Window & {
  [SOFT_L3_MESH_L2_WINDOW_KEY]?: SoftL3DualDeviceL2Artifact;
};

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null
);

export const parseSoftL3MeshL2Artifact = (
  value: unknown,
): SoftL3DualDeviceL2Artifact | null => {
  if (!isRecord(value)) {
    return null;
  }
  const artifact: SoftL3DualDeviceL2Artifact = {
    ...(typeof value.verdict === "string" ? { verdict: value.verdict } : {}),
    ...(typeof value.localPeerDemoteL2Pass === "boolean"
      ? { localPeerDemoteL2Pass: value.localPeerDemoteL2Pass }
      : {}),
    ...(typeof value.localSoftL3ContactL2Pass === "boolean"
      ? { localSoftL3ContactL2Pass: value.localSoftL3ContactL2Pass }
      : {}),
    ...(typeof value.dualDeviceSoftL3L2Pass === "boolean"
      ? { dualDeviceSoftL3L2Pass: value.dualDeviceSoftL3L2Pass }
      : {}),
    ...(typeof value.softL3ContactDualDeviceL2Pass === "boolean"
      ? { softL3ContactDualDeviceL2Pass: value.softL3ContactDualDeviceL2Pass }
      : {}),
    ...(typeof value.softL3FixedClaimable === "boolean"
      ? { softL3FixedClaimable: value.softL3FixedClaimable }
      : {}),
    ...(typeof value.softL3ContactClaimable === "boolean"
      ? { softL3ContactClaimable: value.softL3ContactClaimable }
      : {}),
  };
  return artifact;
};

export const readSoftL3MeshL2ArtifactFromWindow = (
  target: Window | null | undefined = typeof window === "undefined" ? null : window,
): SoftL3DualDeviceL2Artifact | null => {
  if (!target) {
    return null;
  }
  return parseSoftL3MeshL2Artifact((target as SoftL3MeshL2Window)[SOFT_L3_MESH_L2_WINDOW_KEY]);
};
