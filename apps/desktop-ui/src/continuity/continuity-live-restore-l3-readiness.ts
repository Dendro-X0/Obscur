/**
 * M4b — Continuity live restore L3 readiness (separate from Continuity Pass v1).
 * Continuity Pass tip passClaimable must not depend on this criterion.
 */

import {
  continuityLiveRestoreL3Met,
  type ContinuityLiveRestoreL3Artifact,
} from "./continuity-live-restore-l3";

export type ContinuityLiveRestoreL3CriterionId =
  | "tauri_dual_profile"
  | "carrier_file"
  | "carrier_m4_transfer"
  | "live_restore_l3"
  | "honesty_not_delta";

export type ContinuityLiveRestoreL3CriterionState = "met" | "partial" | "owed";

export type ContinuityLiveRestoreL3Criterion = Readonly<{
  id: ContinuityLiveRestoreL3CriterionId;
  label: string;
  state: ContinuityLiveRestoreL3CriterionState;
  detail: string;
}>;

export type ContinuityLiveRestoreL3Readiness = Readonly<{
  version: 1;
  /** True only when live_restore_l3 met — still ≠ marketing without named ask. */
  liveL3Ready: boolean;
  metCount: number;
  owedCount: number;
  criteria: ReadonlyArray<ContinuityLiveRestoreL3Criterion>;
  honesty: string;
}>;

export type ContinuityLiveRestoreL3ReadinessInput = Readonly<{
  tauriDualProfileHint: boolean;
  carrierFile: boolean;
  carrierM4Transfer: boolean;
  liveRestoreL3Pass: boolean;
}>;

export const evaluateContinuityLiveRestoreL3Readiness = (
  input: ContinuityLiveRestoreL3ReadinessInput,
): ContinuityLiveRestoreL3Readiness => {
  const criteria: ContinuityLiveRestoreL3Criterion[] = [
    {
      id: "tauri_dual_profile",
      label: "Tauri dual-profile surface",
      state: input.tauriDualProfileHint ? "met" : "owed",
      detail: input.tauriDualProfileHint
        ? "Dual CDP / native profiles hinted"
        : "Dual remaster profiles owed",
    },
    {
      id: "carrier_file",
      label: "File carrier across live profiles",
      state: input.carrierFile ? "met" : "owed",
      detail: input.carrierFile ? "File restore observed" : "File live restore owed",
    },
    {
      id: "carrier_m4_transfer",
      label: "M4 transfer across live profiles",
      state: input.carrierM4Transfer ? "met" : "owed",
      detail: input.carrierM4Transfer ? "M4 accept observed" : "M4 live transfer owed",
    },
    {
      id: "live_restore_l3",
      label: "Live restore L3 artifact",
      state: input.liveRestoreL3Pass ? "met" : "owed",
      detail: input.liveRestoreL3Pass
        ? "L3 artifact recorded"
        : "m4b dual-CDP soak owed",
    },
    {
      id: "honesty_not_delta",
      label: "Honesty: restore ≠ live delta",
      state: "met",
      detail: "Live delta sync invent refused (out of M4b v1)",
    },
  ];

  const metCount = criteria.filter((row) => row.state === "met").length;
  const owedCount = criteria.filter((row) => row.state !== "met").length;
  const liveL3Ready = input.liveRestoreL3Pass === true;

  return {
    version: 1,
    liveL3Ready,
    metCount,
    owedCount,
    criteria,
    honesty: liveL3Ready
      ? "Live restore L3 ready — marketing needs CONTINUITY_LIVE_L3_NAMED_ASK"
      : "Continuity methods available · M4b live restore L3 not claimed",
  };
};

export const remasterContinuityLiveRestoreL3ReadinessInput = (
  overrides?: Partial<ContinuityLiveRestoreL3ReadinessInput>,
): ContinuityLiveRestoreL3ReadinessInput => ({
  tauriDualProfileHint: false,
  carrierFile: false,
  carrierM4Transfer: false,
  liveRestoreL3Pass: false,
  ...overrides,
});

export const remasterContinuityLiveRestoreL3ReadinessInputFromArtifact = (
  artifact: ContinuityLiveRestoreL3Artifact | null | undefined,
): ContinuityLiveRestoreL3ReadinessInput => (
  remasterContinuityLiveRestoreL3ReadinessInput({
    tauriDualProfileHint: continuityLiveRestoreL3Met(artifact),
    carrierFile: artifact?.carrierFile === true,
    carrierM4Transfer: artifact?.carrierM4Transfer === true,
    liveRestoreL3Pass: continuityLiveRestoreL3Met(artifact),
  })
);
