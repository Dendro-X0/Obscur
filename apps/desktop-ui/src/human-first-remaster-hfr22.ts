/**
 * HFR22 — transient + call overlays (P6/P8 · T7–T12).
 * ≠ Continuity Pass invent · ≠ Soft L3 invent · ≠ MainShell dump · ≠ SFU video Pass invent.
 */

export const HUMAN_FIRST_HFR22 = true as const;
export const HUMAN_FIRST_HFR22_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR22_CONTINUITY_PASS_INVENT = false as const;
export const HUMAN_FIRST_HFR22_MAIN_SHELL_DUMP = false as const;
export const HUMAN_FIRST_HFR22_SFU_VIDEO_PASS_INVENT = false as const;

export const HUMAN_FIRST_HFR22_NAMED_ASK = "human-first-remaster HFR22" as const;
export const HUMAN_FIRST_HFR22_PROOF_GATE = "verify:human-first-remaster-hfr22" as const;
export const HUMAN_FIRST_HFR22_OWNER = "apps/desktop-ui/src/shell/RemasterToastHost.tsx" as const;
export const HUMAN_FIRST_HFR22_STAMP = "hfr22" as const;

export const HUMAN_FIRST_HFR22_SURFACES = [
  "RemasterToastHost",
  "RemasterConfirmDialog",
  "MediaDeviceConsentDialog",
  "RemasterBusyProgress",
  "voice-call-overlay",
] as const;
