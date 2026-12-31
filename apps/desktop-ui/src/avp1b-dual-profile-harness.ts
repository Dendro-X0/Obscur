/**
 * AVP1b — dual-profile AV soak harness / checklist (L1).
 * Procedure shelf only · live ≥15s soak unpaid · AV_CLAIMABLE false ·
 * ≠ ask ENV · ≠ re-soak GA5b · R5e/P2 retained · Soft L3 invent false.
 */

export const AVP1B = true as const;
export const AVP1B_STAMP = "avp1b" as const;
export const AVP1B_PASS_INVENT = false as const;
export const AVP1B_AV_CLAIMABLE = false as const;
export const AVP1B_ASK_ENV = false as const;
export const AVP1B_RESOAK = false as const;
export const AVP1B_LIVE_SOAK_READY = false as const;
export const AVP1B_HARNESS_LANDED = true as const;
export const AVP1B_PROOF_GATE = "verify:avp1b" as const;
export const AVP1B_PROCEDURE =
  "specs/backend/m1-l3-dual-profile-av-soak-procedure-2026-10.md" as const;

/** Checklist mirrored from M1-L3 procedure — harness only · soak unpaid. */
export const AVP1B_SOAK_CHECKLIST = [
  "real_camera_getUserMedia_video",
  "relays_open",
  "lab_canvas_off",
  "callType_video_negotiated",
  "dual_profile_A_dials_B",
  "accept_and_live_panes",
  "connected_av_ge_15s",
  "hangup_honesty",
] as const;

export type Avp1bHarnessReadiness = Readonly<{
  harnessLanded: true;
  liveSoakReady: false;
  checklist: typeof AVP1B_SOAK_CHECKLIST;
  avClaimable: false;
  detail: string;
}>;

export const classifyAvp1bHarnessReadiness = (): Avp1bHarnessReadiness => ({
  harnessLanded: true,
  liveSoakReady: false,
  checklist: AVP1B_SOAK_CHECKLIST,
  avClaimable: false,
  detail:
    "AVP1b harness Landed (L1) · dual-profile AV ≥15s live soak unpaid · avClaimable false · ≠ ask ENV",
});
