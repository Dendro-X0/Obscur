/**
 * M4b — optional live restore L3 artifact for readiness chrome.
 * CDP/soak may set window.__OBSCUR_CONTINUITY_LIVE_RESTORE_L3__.
 * ≠ Continuity Pass invent · ≠ live delta invent · ≠ M4b L3 Pass until claimable.
 */

import type { ContinuityLiveRestoreL3Artifact } from "./continuity-live-restore-l3";

export const CONTINUITY_LIVE_RESTORE_L3_WINDOW_KEY = "__OBSCUR_CONTINUITY_LIVE_RESTORE_L3__";

type ContinuityLiveRestoreL3Window = Window & {
  [CONTINUITY_LIVE_RESTORE_L3_WINDOW_KEY]?: ContinuityLiveRestoreL3Artifact;
};

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null
);

export const parseContinuityLiveRestoreL3Artifact = (
  value: unknown,
): ContinuityLiveRestoreL3Artifact | null => {
  if (!isRecord(value)) {
    return null;
  }
  return {
    ...(typeof value.verdict === "string" ? { verdict: value.verdict } : {}),
    ...(typeof value.liveRestoreL3Pass === "boolean"
      ? { liveRestoreL3Pass: value.liveRestoreL3Pass }
      : {}),
    ...(typeof value.continuityLiveL3Claimable === "boolean"
      ? { continuityLiveL3Claimable: value.continuityLiveL3Claimable }
      : {}),
    ...(typeof value.carrierFile === "boolean" ? { carrierFile: value.carrierFile } : {}),
    ...(typeof value.carrierM4Transfer === "boolean"
      ? { carrierM4Transfer: value.carrierM4Transfer }
      : {}),
  };
};

export const readContinuityLiveRestoreL3ArtifactFromWindow = (
  target: Window | null | undefined = typeof window === "undefined" ? null : window,
): ContinuityLiveRestoreL3Artifact | null => {
  if (!target) {
    return null;
  }
  return parseContinuityLiveRestoreL3Artifact(
    (target as ContinuityLiveRestoreL3Window)[CONTINUITY_LIVE_RESTORE_L3_WINDOW_KEY],
  );
};
