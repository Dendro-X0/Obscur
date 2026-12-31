/**
 * R44 / R5e / R5f — remaster media readiness honesty.
 * 1:1 voice shipped · video usable gated by hasCameraUsable ·
 * stranger hitch gated by hasStrangerHitchCarrier · conference not claimed.
 */

export type MediaPartialCriterionId =
  | "voice_1_1"
  | "mic_device"
  | "video_surface"
  | "webrtc_local"
  | "peer_hitch_loopback"
  | "camera_usable"
  | "conference";

export type MediaPartialCriterionState = "met" | "partial" | "owed";

export type MediaPartialCriterion = Readonly<{
  id: MediaPartialCriterionId;
  label: string;
  state: MediaPartialCriterionState;
  detail: string;
}>;

export type MediaPartialReadiness = Readonly<{
  version: 1;
  videoUsableClaimable: boolean;
  conferenceClaimable: boolean;
  strangerHitchClaimable: boolean;
  metCount: number;
  partialCount: number;
  owedCount: number;
  criteria: ReadonlyArray<MediaPartialCriterion>;
  honesty: string;
}>;

export type MediaPartialReadinessInput = Readonly<{
  hasVoice11: boolean;
  hasVideoSurface: boolean;
  hasWebrtcLocal: boolean;
  hasPeerHitchLoopback: boolean;
  /** R5f — carrier deliver hitch (≠ lab bus alone). */
  hasStrangerHitchCarrier: boolean;
  hasCameraUsable: boolean;
  /** R110 — enumerateDevices videoinput present · ≠ usable Pass alone. */
  hasCameraDevicePresent: boolean;
  /** R117 — enumerateDevices audioinput present. */
  hasMicDevicePresent: boolean;
  hasConference: boolean;
}>;

export const evaluateMediaPartialReadiness = (
  input: MediaPartialReadinessInput,
): MediaPartialReadiness => {
  const criteria: MediaPartialCriterion[] = [
    {
      id: "voice_1_1",
      label: "1:1 voice",
      state: input.hasVoice11 ? "met" : "owed",
      detail: input.hasVoice11 ? "VoiceDock + ports" : "Voice owed",
    },
    {
      id: "mic_device",
      label: "Microphone device",
      state: input.hasMicDevicePresent ? "met" : "owed",
      detail: input.hasMicDevicePresent
        ? "Device listed"
        : "No mic listed",
    },
    {
      id: "video_surface",
      label: "1:1 video surface",
      state: !input.hasVideoSurface
        ? "owed"
        : input.hasCameraUsable
          ? "met"
          : "partial",
      detail: !input.hasVideoSurface
        ? "Video surface owed"
        : input.hasCameraUsable
          ? "CTA · panes · camera path · 1:1 video usable"
          : "CTA · panes · lab_canvas/fallback · camera Pass not claimed",
    },
    {
      id: "webrtc_local",
      label: "WebRTC local preview",
      state: input.hasWebrtcLocal ? "partial" : "owed",
      detail: input.hasWebrtcLocal
        ? "getUserMedia + PC · hitch Partial"
        : "WebRTC wrap owed",
    },
    {
      id: "peer_hitch_loopback",
      label: "Peer hitch (loopback)",
      state: input.hasStrangerHitchCarrier
        ? "met"
        : input.hasPeerHitchLoopback
          ? "partial"
          : "owed",
      detail: input.hasStrangerHitchCarrier
        ? "Carrier deliver hitch · stranger hitch Pass"
        : input.hasPeerHitchLoopback
          ? "Lab bus remote track · stranger hitch Pass not claimed"
          : "Peer hitch owed",
    },
    {
      id: "camera_usable",
      label: "Camera / video usable",
      state: input.hasCameraUsable
        ? "met"
        : input.hasCameraDevicePresent
          ? "partial"
          : "owed",
      detail: input.hasCameraUsable
        ? "Camera path proven (P2 L2)"
        : input.hasCameraDevicePresent
          ? "Device listed · usable Pass not claimed"
          : "Camera blocks video usable claim",
    },
    {
      id: "conference",
      label: "Conference / multiparty AV",
      state: input.hasConference ? "met" : "owed",
      detail: input.hasConference ? "Conference shipped" : "Conference invent not claimed",
    },
  ];
  const metCount = criteria.filter((row) => row.state === "met").length;
  const partialCount = criteria.filter((row) => row.state === "partial").length;
  const owedCount = criteria.filter((row) => row.state === "owed").length;
  const videoUsableClaimable = input.hasCameraUsable && input.hasVideoSurface;
  const strangerHitchClaimable = input.hasStrangerHitchCarrier === true;
  const videoBit = videoUsableClaimable
    ? "1:1 video usable Pass"
    : "video usable not claimed";
  const hitchBit = strangerHitchClaimable
    ? "stranger hitch Pass"
    : "stranger hitch Pass not claimed";
  const conferenceClaimable = input.hasConference === true;
  const conferenceBit = conferenceClaimable
    ? "conference Pass (small-group voice)"
    : "conference not claimed";
  const honesty = videoUsableClaimable || strangerHitchClaimable || conferenceClaimable
    ? `${videoBit} · ${hitchBit} · ${conferenceBit}`
    : `Media Partial · ${videoBit} · ${hitchBit} · ${conferenceBit}`;
  return {
    version: 1,
    videoUsableClaimable,
    conferenceClaimable,
    strangerHitchClaimable,
    metCount,
    partialCount,
    owedCount,
    criteria,
    honesty,
  };
};

/** Remaster defaults · pass camera / stranger hitch from artifacts or live proof. */
export const remasterMediaPartialReadinessInput = (
  overrides?: Partial<MediaPartialReadinessInput>,
): MediaPartialReadinessInput => ({
  hasVoice11: true,
  hasVideoSurface: true,
  hasWebrtcLocal: true,
  hasPeerHitchLoopback: true,
  hasStrangerHitchCarrier: false,
  hasCameraUsable: false,
  hasCameraDevicePresent: false,
  hasMicDevicePresent: false,
  hasConference: false,
  ...overrides,
});
