/**
 * R6c / Continuity Pass — optional dual-device L2 artifact for readiness chrome.
 * CDP/local soak may set window.__OBSCUR_CONTINUITY_DUAL_DEVICE_L2__.
 * ≠ Continuity Pass marketing until continuityPassClaimable + named ask.
 */

import type { ContinuityDualDeviceL2Artifact } from "./continuity-dual-device-l2";

export const CONTINUITY_DUAL_DEVICE_L2_WINDOW_KEY = "__OBSCUR_CONTINUITY_DUAL_DEVICE_L2__";

type ContinuityDualDeviceL2Window = Window & {
  [CONTINUITY_DUAL_DEVICE_L2_WINDOW_KEY]?: ContinuityDualDeviceL2Artifact;
};

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null
);

export const parseContinuityDualDeviceL2Artifact = (
  value: unknown,
): ContinuityDualDeviceL2Artifact | null => {
  if (!isRecord(value)) {
    return null;
  }
  return {
    ...(typeof value.verdict === "string" ? { verdict: value.verdict } : {}),
    ...(typeof value.dualDeviceL2Pass === "boolean"
      ? { dualDeviceL2Pass: value.dualDeviceL2Pass }
      : {}),
    ...(typeof value.continuityPassClaimable === "boolean"
      ? { continuityPassClaimable: value.continuityPassClaimable }
      : {}),
  };
};

export const readContinuityDualDeviceL2ArtifactFromWindow = (
  target: Window | null | undefined = typeof window === "undefined" ? null : window,
): ContinuityDualDeviceL2Artifact | null => {
  if (!target) {
    return null;
  }
  return parseContinuityDualDeviceL2Artifact(
    (target as ContinuityDualDeviceL2Window)[CONTINUITY_DUAL_DEVICE_L2_WINDOW_KEY],
  );
};
