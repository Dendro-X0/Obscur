/**
 * R3 / R5 / R3b — remaster 1:1 voice + video ports.
 * Hung-dial Soft L3 Fixed / Continuity Pass / conference not claimed.
 * Lab canvas ≠ video usable Pass · local-preview ≠ peer hitch Pass.
 */

import type { VoiceCallEndReason } from "./voice-call-end-reason";

export type { VoiceCallEndReason } from "./voice-call-end-reason";

export type VoiceCallPhase =
  | "idle"
  | "ringing_outgoing"
  | "ringing_incoming"
  | "connecting"
  | "connected"
  | "ended";

export type VoiceCallType = "voice" | "video";

/** Local media outcome for video attempts. */
export type VoiceMediaMode = "audio" | "video" | "voice_fallback" | "lab_canvas";

export type VoiceCallStatus = Readonly<{
  callId: string;
  peerId: string;
  peerLabel: string;
  phase: VoiceCallPhase;
  role: "host" | "joiner";
  sinceUnixMs: number;
  callType: VoiceCallType;
  mediaMode: VoiceMediaMode;
  /** Lab/stub honesty — never claim packaged WebRTC / video usable Pass from lab alone. */
  transport: "lab" | "webrtc";
  /** R3b — local getUserMedia acquired. */
  hasLocalMedia: boolean;
  /** R3b — remote track attached (peer hitch). */
  hasRemoteMedia: boolean;
  /** R109 — local mic muted (device-local · ≠ Soft L3 hung-dial). */
  localAudioMuted: boolean;
  /** R112 — local camera off (≠ video usable Pass). */
  localVideoMuted: boolean;
  /** R119 — terminal reason when phase is ended · Soft L3 hung-dial invent not claimed. */
  endReason: VoiceCallEndReason | null;
}>;

export type StartVoiceCallParams = Readonly<{
  peerId: string;
  peerLabel: string;
  callType?: VoiceCallType;
}>;

export type VoicePorts = Readonly<{
  getStatus: () => VoiceCallStatus | null;
  subscribe: (listener: (status: VoiceCallStatus | null) => void) => () => void;
  startOutgoing: (params: StartVoiceCallParams) => Promise<VoiceCallStatus>;
  acceptIncoming: () => Promise<VoiceCallStatus | null>;
  declineIncoming: () => Promise<void>;
  endCall: () => Promise<void>;
  /** R109 — mute/unmute local audio tracks (lab: flag only). */
  setLocalAudioMuted: (muted: boolean) => void;
  /** R112 — mute/unmute local video tracks (lab: flag only). */
  setLocalVideoMuted: (muted: boolean) => void;
  /** R3b — live local MediaStream when present. */
  getLocalStream: () => MediaStream | null;
  /** R3b — live remote MediaStream when present. */
  getRemoteStream: () => MediaStream | null;
  /**
   * R5d — ingest inbound carrier plaintext (voice-signal prefix).
   * Returns true when a signal was consumed. Lab may omit / always false.
   */
  ingestCarrierPlaintext?: (plaintext: string) => boolean;
}>;

export const isVoiceAvStagePhase = (phase: VoiceCallPhase): boolean => (
  phase === "ringing_incoming"
  || phase === "connecting"
  || phase === "connected"
);

export const shouldShowVideoCallPanes = (
  status: VoiceCallStatus | null,
): boolean => (
  status !== null
  && status.callType === "video"
  && isVoiceAvStagePhase(status.phase)
);

export const shouldShowPeerHitchBanner = (
  status: VoiceCallStatus | null,
): boolean => (
  status !== null
  && status.transport === "webrtc"
  && status.hasLocalMedia
  && !status.hasRemoteMedia
  && (status.phase === "connecting" || status.phase === "connected")
);
