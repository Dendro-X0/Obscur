/**
 * R3c + Hub CX — lab vs webrtc VoicePorts selection for Vite desktop-ui.
 * Lab: CI / Node / LAB_STUBS / explicit WEBRTC_VOICE=0.
 * WebRTC: WEBRTC_VOICE=1 · or browser with RTCPeerConnection (vite stranger default).
 * ≠ stranger hitch Pass · ≠ Soft L3 hung-dial Fixed · ≠ SFU video Pass.
 */

import type { VoicePorts } from "./ports";

export type VoicePortSource = "lab" | "webrtc";

/**
 * Env preference for WebRTC voice.
 * - `true` — force webrtc (`OBSCUR_DESKTOP_UI_WEBRTC_VOICE=1`)
 * - `false` — force lab (`=0`)
 * - `null` — auto (browser RTCPeerConnection → webrtc · else lab)
 */
export type WebrtcVoiceOptIn = boolean | null;

export type ResolveVoicePortsParams = Readonly<{
  /** CI / explicit lab — OBSCUR_DESKTOP_UI_LAB_STUBS=1 */
  forceLabStubs?: boolean;
  /**
   * WebRTC preference — true / false / null(auto).
   * @see readDesktopUiWebrtcVoiceOptIn
   */
  webrtcVoiceOptIn?: WebrtcVoiceOptIn;
  /**
   * Hub CX — inject for tests. Default: `typeof RTCPeerConnection === "function"`.
   */
  webrtcRuntimeCapable?: boolean;
  labPorts: VoicePorts;
  webrtcPorts: VoicePorts;
}>;

export type ResolvedVoicePorts = Readonly<{
  ports: VoicePorts;
  source: VoicePortSource;
}>;

export const readDesktopUiWebrtcVoiceOptIn = (
  envValue: string | undefined = typeof import.meta !== "undefined"
    ? import.meta.env?.OBSCUR_DESKTOP_UI_WEBRTC_VOICE
    : undefined,
): WebrtcVoiceOptIn => {
  if (envValue === "1") {
    return true;
  }
  if (envValue === "0") {
    return false;
  }
  return null;
};

export const isDesktopUiWebrtcRuntimeCapable = (
  globalObject: { RTCPeerConnection?: unknown } = globalThis as {
    RTCPeerConnection?: unknown;
  },
): boolean => typeof globalObject.RTCPeerConnection === "function";

export const resolveDesktopUiVoicePorts = (
  params: ResolveVoicePortsParams,
): ResolvedVoicePorts => {
  if (params.forceLabStubs === true) {
    return { source: "lab", ports: params.labPorts };
  }
  if (params.webrtcVoiceOptIn === true) {
    return { source: "webrtc", ports: params.webrtcPorts };
  }
  if (params.webrtcVoiceOptIn === false) {
    return { source: "lab", ports: params.labPorts };
  }
  const capable = params.webrtcRuntimeCapable
    ?? isDesktopUiWebrtcRuntimeCapable();
  if (capable) {
    return { source: "webrtc", ports: params.webrtcPorts };
  }
  return { source: "lab", ports: params.labPorts };
};
