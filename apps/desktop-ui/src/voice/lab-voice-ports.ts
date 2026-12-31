/**
 * R3 / R5 — lab VoicePorts (simulated lifecycle · no WebRTC).
 * Video starts as lab_canvas · ≠ video usable Pass · Soft L3 paused.
 */

import type {
  StartVoiceCallParams,
  VoiceCallStatus,
  VoiceCallType,
  VoiceMediaMode,
  VoicePorts,
} from "./ports";

export type CreateLabVoicePortsParams = Readonly<{
  /** Auto-advance outgoing ring → connecting → connected (ms). 0 = manual only. */
  autoConnectMs?: number;
  /**
   * R5 — force camera-unavailable path for video starts (voice_fallback).
   * Default lab video uses lab_canvas.
   */
  forceCameraUnavailable?: boolean;
  /**
   * R116 — end outgoing ring after ms if still ringing_outgoing.
   * 0 = disabled · ≠ Soft L3 hung-dial invent.
   */
  ringTimeoutMs?: number;
}>;

const newCallId = (): string => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "").slice(0, 16);
  }
  return `call${Date.now().toString(16)}`;
};

const mediaModeForStart = (
  callType: VoiceCallType,
  forceCameraUnavailable: boolean,
): VoiceMediaMode => {
  if (callType === "voice") {
    return "audio";
  }
  if (forceCameraUnavailable) {
    return "voice_fallback";
  }
  return "lab_canvas";
};

export const createLabVoicePorts = (
  params?: CreateLabVoicePortsParams,
): VoicePorts & Readonly<{
  /** Test/helper — inject an incoming ring. */
  simulateIncoming: (peer: Readonly<{
    peerId: string;
    peerLabel: string;
    callType?: VoiceCallType;
  }>) => VoiceCallStatus;
}> => {
  let status: VoiceCallStatus | null = null;
  const listeners = new Set<(next: VoiceCallStatus | null) => void>();
  let timer: ReturnType<typeof setTimeout> | null = null;
  let ringTimer: ReturnType<typeof setTimeout> | null = null;
  const autoConnectMs = params?.autoConnectMs ?? 400;
  const forceCameraUnavailable = params?.forceCameraUnavailable === true;
  const ringTimeoutMs = params?.ringTimeoutMs ?? 0;

  const clearTimer = () => {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  };

  const clearRingTimer = () => {
    if (ringTimer !== null) {
      clearTimeout(ringTimer);
      ringTimer = null;
    }
  };

  const publish = (next: VoiceCallStatus | null) => {
    status = next;
    for (const listener of listeners) {
      listener(next);
    }
  };

  const scheduleRingTimeout = (callId: string) => {
    clearRingTimer();
    if (ringTimeoutMs <= 0) {
      return;
    }
    ringTimer = setTimeout(() => {
      if (!status || status.callId !== callId || status.phase !== "ringing_outgoing") {
        return;
      }
      clearTimer();
      publish({
        ...status,
        phase: "ended",
        endReason: "ring_timeout",
        sinceUnixMs: Date.now(),
      });
      timer = setTimeout(() => publish(null), 800);
    }, ringTimeoutMs);
  };

  const advanceOutgoing = (callId: string) => {
    clearTimer();
    if (autoConnectMs <= 0) {
      return;
    }
    timer = setTimeout(() => {
      if (!status || status.callId !== callId || status.phase !== "ringing_outgoing") {
        return;
      }
      clearRingTimer();
      publish({ ...status, phase: "connecting", sinceUnixMs: Date.now() });
      timer = setTimeout(() => {
        if (!status || status.callId !== callId || status.phase !== "connecting") {
          return;
        }
        publish({ ...status, phase: "connected", sinceUnixMs: Date.now() });
      }, autoConnectMs);
    }, autoConnectMs);
  };

  return {
    getStatus: () => status,
    subscribe: (listener) => {
      listeners.add(listener);
      listener(status);
      return () => {
        listeners.delete(listener);
      };
    },
    startOutgoing: async (start: StartVoiceCallParams) => {
      clearTimer();
      clearRingTimer();
      const callType: VoiceCallType = start.callType === "video" ? "video" : "voice";
      const next: VoiceCallStatus = {
        callId: newCallId(),
        peerId: start.peerId.trim(),
        peerLabel: start.peerLabel.trim() || start.peerId.trim(),
        phase: "ringing_outgoing",
        role: "host",
        sinceUnixMs: Date.now(),
        callType,
        mediaMode: mediaModeForStart(callType, forceCameraUnavailable),
        transport: "lab",
        hasLocalMedia: false,
        hasRemoteMedia: false,
        localAudioMuted: false,
        localVideoMuted: false,
        endReason: null,
      };
      publish(next);
      scheduleRingTimeout(next.callId);
      advanceOutgoing(next.callId);
      return next;
    },
    getLocalStream: () => null,
    getRemoteStream: () => null,
    setLocalAudioMuted: (muted: boolean) => {
      if (!status || status.phase === "idle" || status.phase === "ended") {
        return;
      }
      publish({ ...status, localAudioMuted: muted === true });
    },
    setLocalVideoMuted: (muted: boolean) => {
      if (!status || status.phase === "idle" || status.phase === "ended") {
        return;
      }
      publish({ ...status, localVideoMuted: muted === true });
    },
    ingestCarrierPlaintext: () => false,
    acceptIncoming: async () => {
      if (!status || status.phase !== "ringing_incoming") {
        return null;
      }
      clearTimer();
      clearRingTimer();
      const connecting: VoiceCallStatus = {
        ...status,
        phase: "connecting",
        sinceUnixMs: Date.now(),
      };
      publish(connecting);
      if (autoConnectMs > 0) {
        const callId = connecting.callId;
        timer = setTimeout(() => {
          if (!status || status.callId !== callId || status.phase !== "connecting") {
            return;
          }
          publish({ ...status, phase: "connected", sinceUnixMs: Date.now() });
        }, autoConnectMs);
      }
      return connecting;
    },
    declineIncoming: async () => {
      if (!status || status.phase !== "ringing_incoming") {
        return;
      }
      clearTimer();
      clearRingTimer();
      publish({
        ...status,
        phase: "ended",
        endReason: "declined",
        sinceUnixMs: Date.now(),
      });
      timer = setTimeout(() => publish(null), 800);
    },
    endCall: async () => {
      if (!status || status.phase === "idle" || status.phase === "ended") {
        publish(null);
        return;
      }
      clearTimer();
      clearRingTimer();
      publish({
        ...status,
        phase: "ended",
        endReason: "user_ended",
        sinceUnixMs: Date.now(),
      });
      timer = setTimeout(() => publish(null), 800);
    },
    simulateIncoming: ({ peerId, peerLabel, callType }) => {
      clearTimer();
      clearRingTimer();
      const type: VoiceCallType = callType === "video" ? "video" : "voice";
      const next: VoiceCallStatus = {
        callId: newCallId(),
        peerId: peerId.trim(),
        peerLabel: peerLabel.trim() || peerId.trim(),
        phase: "ringing_incoming",
        role: "joiner",
        sinceUnixMs: Date.now(),
        callType: type,
        mediaMode: mediaModeForStart(type, forceCameraUnavailable),
        transport: "lab",
        hasLocalMedia: false,
        hasRemoteMedia: false,
        localAudioMuted: false,
        localVideoMuted: false,
        endReason: null,
      };
      publish(next);
      return next;
    },
  };
};
