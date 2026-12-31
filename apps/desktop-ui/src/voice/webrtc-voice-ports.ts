/**
 * R3b / R5b — WebRTC VoicePorts (local media + RTCPeerConnection + optional signaling).
 * Without signaling: local-preview · ≠ peer hitch Pass.
 * With lab bus loopback: hitch L1 · ≠ stranger multi-device Pass.
 */

import {
  mergeAvStreams,
  requestMediaStream,
  stopMediaStream,
  type RequestMediaStreamFn,
} from "./media-access";
import type {
  StartVoiceCallParams,
  VoiceCallEndReason,
  VoiceCallStatus,
  VoiceCallType,
  VoiceMediaMode,
  VoicePorts,
} from "./ports";
import type { VoiceSignalingPort } from "./signaling";

export type MergeAvStreamsFn = (
  audioStream: MediaStream,
  videoStream: MediaStream,
) => MediaStream;

export type CreateEmptyStreamFn = () => MediaStream;

export type CreateWebrtcVoicePortsParams = Readonly<{
  requestStream?: RequestMediaStreamFn;
  createPeerConnection?: () => RTCPeerConnection;
  mergeAvStreams?: MergeAvStreamsFn;
  createEmptyStream?: CreateEmptyStreamFn;
  /** Auto-advance when no signaling (local-preview). */
  connectSettleMs?: number;
  /**
   * R116 — end outgoing ring after ms if still ringing_outgoing.
   * 0 = disabled · ≠ Soft L3 hung-dial invent.
   */
  ringTimeoutMs?: number;
  /** R5b — SDP/ICE signaling. */
  signaling?: VoiceSignalingPort;
  /** Local peer id for signaling routing. */
  selfPeerId?: string;
  /** Loopback joiner: auto-accept inbound offers. */
  autoAnswerOffers?: boolean;
}>;

const newCallId = (): string => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "").slice(0, 16);
  }
  return `call${Date.now().toString(16)}`;
};

type AcquireResult =
  | Readonly<{ ok: true; stream: MediaStream; mediaMode: VoiceMediaMode }>
  | Readonly<{ ok: false; reason: string }>;

const acquireLocal = async (
  callType: VoiceCallType,
  request: RequestMediaStreamFn,
  merge: MergeAvStreamsFn,
): Promise<AcquireResult> => {
  const audio = await request({ kind: "microphone" });
  if (!audio.ok) {
    return { ok: false, reason: `Microphone unavailable (${audio.reasonCode})` };
  }
  if (callType !== "video") {
    return { ok: true, stream: audio.stream, mediaMode: "audio" };
  }
  const video = await request({ kind: "camera" });
  if (!video.ok) {
    return {
      ok: true,
      stream: audio.stream,
      mediaMode: "voice_fallback",
    };
  }
  return {
    ok: true,
    stream: merge(audio.stream, video.stream),
    mediaMode: "video",
  };
};

const sdpFromDesc = (desc: RTCSessionDescriptionInit | null | undefined): string => (
  typeof desc?.sdp === "string" ? desc.sdp : ""
);

export const createWebrtcVoicePorts = (
  params?: CreateWebrtcVoicePortsParams,
): VoicePorts => {
  let status: VoiceCallStatus | null = null;
  let localStream: MediaStream | null = null;
  let remoteStream: MediaStream | null = null;
  let peerConnection: RTCPeerConnection | null = null;
  let pendingOfferSdp: string | null = null;
  const listeners = new Set<(next: VoiceCallStatus | null) => void>();
  let timer: ReturnType<typeof setTimeout> | null = null;
  let ringTimer: ReturnType<typeof setTimeout> | null = null;
  let unsubSignal: (() => void) | null = null;
  const request = params?.requestStream ?? requestMediaStream;
  const merge = params?.mergeAvStreams ?? mergeAvStreams;
  const emptyStream = params?.createEmptyStream ?? (() => new MediaStream());
  const createPc = params?.createPeerConnection
    ?? (() => new RTCPeerConnection());
  const connectSettleMs = params?.connectSettleMs ?? 120;
  const ringTimeoutMs = params?.ringTimeoutMs ?? 0;
  const signaling = params?.signaling;
  /** Lowercase — codec normalizes peers; case mismatch drops dual-profile offers. */
  const selfPeerId = (params?.selfPeerId ?? "").trim().toLowerCase();
  const autoAnswerOffers = params?.autoAnswerOffers === true;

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

  let finishEndImpl: (reason: VoiceCallEndReason) => void = () => {};

  const scheduleRingTimeout = (callId: string) => {
    clearRingTimer();
    if (ringTimeoutMs <= 0) {
      return;
    }
    ringTimer = setTimeout(() => {
      if (!status || status.callId !== callId || status.phase !== "ringing_outgoing") {
        return;
      }
      finishEndImpl("ring_timeout");
    }, ringTimeoutMs);
  };

  const publish = (next: VoiceCallStatus | null) => {
    status = next;
    for (const listener of listeners) {
      listener(next);
    }
  };

  const markRemoteMedia = () => {
    if (!status) {
      return;
    }
    const hasRemote = Boolean(remoteStream && remoteStream.getTracks().length > 0);
    if (status.hasRemoteMedia === hasRemote && status.phase === "connected") {
      return;
    }
    publish({
      ...status,
      hasRemoteMedia: hasRemote,
      phase: hasRemote && status.phase === "connecting" ? "connected" : status.phase,
      sinceUnixMs: hasRemote && status.phase === "connecting" ? Date.now() : status.sinceUnixMs,
    });
  };

  const teardownMedia = () => {
    stopMediaStream(localStream);
    stopMediaStream(remoteStream);
    localStream = null;
    remoteStream = null;
    pendingOfferSdp = null;
    if (peerConnection) {
      try {
        peerConnection.close();
      } catch {
        // ignore
      }
      peerConnection = null;
    }
  };

  const attachLocalToPc = (stream: MediaStream) => {
    peerConnection = createPc();
    remoteStream = emptyStream();
    peerConnection.ontrack = (event) => {
      const track = event.track;
      if (!remoteStream) {
        remoteStream = emptyStream();
      }
      remoteStream.addTrack(track);
      markRemoteMedia();
    };
    peerConnection.onicecandidate = (event) => {
      if (!signaling || !status || !selfPeerId) {
        return;
      }
      signaling.publish({
        kind: "ice",
        callId: status.callId,
        fromPeerId: selfPeerId,
        toPeerId: status.peerId,
        candidate: event.candidate ? JSON.stringify(event.candidate) : null,
      });
    };
    for (const track of stream.getTracks()) {
      peerConnection.addTrack(track, stream);
    }
  };

  const finishEnd = (reason: VoiceCallEndReason) => {
    clearTimer();
    clearRingTimer();
    teardownMedia();
    if (status && status.phase !== "ended") {
      publish({
        ...status,
        phase: "ended",
        endReason: reason,
        hasLocalMedia: false,
        hasRemoteMedia: false,
        sinceUnixMs: Date.now(),
      });
    } else if (status) {
      publish({
        ...status,
        endReason: status.endReason ?? reason,
        hasLocalMedia: false,
        hasRemoteMedia: false,
      });
    }
    timer = setTimeout(() => {
      publish(null);
    }, 800);
  };
  finishEndImpl = finishEnd;

  const settleLocalPreview = (callId: string) => {
    if (signaling) {
      return;
    }
    timer = setTimeout(() => {
      if (!status || status.callId !== callId || status.phase !== "connecting") {
        return;
      }
      publish({
        ...status,
        phase: "connected",
        sinceUnixMs: Date.now(),
      });
    }, connectSettleMs);
  };

  const publishOffer = async () => {
    if (!signaling || !peerConnection || !status || !selfPeerId) {
      return;
    }
    const offer = await peerConnection.createOffer();
    await peerConnection.setLocalDescription(offer);
    signaling.publish({
      kind: "offer",
      callId: status.callId,
      fromPeerId: selfPeerId,
      toPeerId: status.peerId,
      sdp: sdpFromDesc(offer),
      callType: status.callType,
    });
  };

  const publishAnswer = async () => {
    if (!signaling || !peerConnection || !status || !selfPeerId || !pendingOfferSdp) {
      return;
    }
    await peerConnection.setRemoteDescription({ type: "offer", sdp: pendingOfferSdp });
    const answer = await peerConnection.createAnswer();
    await peerConnection.setLocalDescription(answer);
    signaling.publish({
      kind: "answer",
      callId: status.callId,
      fromPeerId: selfPeerId,
      toPeerId: status.peerId,
      sdp: sdpFromDesc(answer),
    });
    pendingOfferSdp = null;
  };

  let acceptIncomingImpl: () => Promise<VoiceCallStatus | null> = async () => null;

  const onSignal = (message: import("./signaling").VoiceSignalMessage) => {
    const toPeer = message.toPeerId.trim().toLowerCase();
    if (!selfPeerId || toPeer !== selfPeerId) {
      return;
    }
    if (message.kind === "offer") {
      if (status !== null && status.phase !== "ended" && status.phase !== "idle") {
        return;
      }
      pendingOfferSdp = message.sdp;
      publish({
        callId: message.callId,
        peerId: message.fromPeerId,
        peerLabel: message.fromPeerId,
        phase: "ringing_incoming",
        role: "joiner",
        sinceUnixMs: Date.now(),
        callType: message.callType,
        mediaMode: message.callType === "video" ? "video" : "audio",
        transport: "webrtc",
        hasLocalMedia: false,
        hasRemoteMedia: false,
        localAudioMuted: false,
        localVideoMuted: false,
        endReason: null,
      });
      if (autoAnswerOffers) {
        void acceptIncomingImpl();
      }
      return;
    }
    if (message.kind === "answer") {
      if (!peerConnection || !status || status.callId !== message.callId) {
        return;
      }
      void peerConnection.setRemoteDescription({ type: "answer", sdp: message.sdp }).then(() => {
        if (!status || status.callId !== message.callId) {
          return;
        }
        publish({
          ...status,
          phase: "connected",
          sinceUnixMs: Date.now(),
        });
        markRemoteMedia();
      });
      return;
    }
    if (message.kind === "ice") {
      if (!peerConnection || !status || status.callId !== message.callId || !message.candidate) {
        return;
      }
      try {
        const candidate = JSON.parse(message.candidate) as RTCIceCandidateInit;
        void peerConnection.addIceCandidate(candidate);
      } catch {
        // ignore malformed lab candidates
      }
    }
  };

  const ingestFromSignaling = (plaintext: string): boolean => {
    const port = signaling as { ingestPlaintext?: (value: string) => unknown } | undefined;
    if (typeof port?.ingestPlaintext !== "function") {
      return false;
    }
    return port.ingestPlaintext(plaintext) != null;
  };

  const ports: VoicePorts = {
    getStatus: () => status,
    getLocalStream: () => localStream,
    getRemoteStream: () => (
      remoteStream && remoteStream.getTracks().length > 0 ? remoteStream : null
    ),
    ingestCarrierPlaintext: ingestFromSignaling,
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
      teardownMedia();
      const callType: VoiceCallType = start.callType === "video" ? "video" : "voice";
      const ringing: VoiceCallStatus = {
        callId: newCallId(),
        peerId: start.peerId.trim(),
        peerLabel: start.peerLabel.trim() || start.peerId.trim(),
        phase: "ringing_outgoing",
        role: "host",
        sinceUnixMs: Date.now(),
        callType,
        mediaMode: callType === "video" ? "video" : "audio",
        transport: "webrtc",
        hasLocalMedia: false,
        hasRemoteMedia: false,
        localAudioMuted: false,
        localVideoMuted: false,
        endReason: null,
      };
      publish(ringing);
      scheduleRingTimeout(ringing.callId);

      const acquired = await acquireLocal(callType, request, merge);
      if (!acquired.ok) {
        clearRingTimer();
        publish({
          ...ringing,
          phase: "ended",
          endReason: "media_failed",
          mediaMode: callType === "video" ? "voice_fallback" : "audio",
          sinceUnixMs: Date.now(),
        });
        timer = setTimeout(() => publish(null), 800);
        throw new Error(acquired.reason);
      }

      localStream = acquired.stream;
      attachLocalToPc(acquired.stream);
      clearRingTimer();
      const connecting: VoiceCallStatus = {
        ...ringing,
        phase: "connecting",
        mediaMode: acquired.mediaMode,
        hasLocalMedia: true,
        hasRemoteMedia: false,
        sinceUnixMs: Date.now(),
      };
      publish(connecting);

      if (signaling && selfPeerId) {
        await publishOffer();
      }
      // Hub CX — local-preview fallback when no peer answers (solo vite) · answer wins if faster.
      settleLocalPreview(connecting.callId);

      return connecting;
    },
    acceptIncoming: async () => acceptIncomingImpl(),
    declineIncoming: async () => {
      if (!status || status.phase !== "ringing_incoming") {
        return;
      }
      finishEnd("declined");
    },
    endCall: async () => {
      if (!status || status.phase === "idle" || status.phase === "ended") {
        teardownMedia();
        publish(null);
        return;
      }
      finishEnd("user_ended");
    },
    setLocalAudioMuted: (muted: boolean) => {
      if (!status || status.phase === "idle" || status.phase === "ended") {
        return;
      }
      const nextMuted = muted === true;
      if (localStream) {
        for (const track of localStream.getAudioTracks()) {
          track.enabled = !nextMuted;
        }
      }
      publish({ ...status, localAudioMuted: nextMuted });
    },
    setLocalVideoMuted: (muted: boolean) => {
      if (!status || status.phase === "idle" || status.phase === "ended") {
        return;
      }
      const nextMuted = muted === true;
      if (localStream) {
        for (const track of localStream.getVideoTracks()) {
          track.enabled = !nextMuted;
        }
      }
      publish({ ...status, localVideoMuted: nextMuted });
    },
  };

  acceptIncomingImpl = async () => {
    if (!status || status.phase !== "ringing_incoming") {
      return null;
    }
    clearTimer();
    const callType = status.callType;
    const acquired = await acquireLocal(callType, request, merge);
    if (!acquired.ok) {
      finishEnd("media_failed");
      throw new Error(acquired.reason);
    }
    localStream = acquired.stream;
    attachLocalToPc(acquired.stream);
    const connecting: VoiceCallStatus = {
      ...status,
      phase: "connecting",
      mediaMode: acquired.mediaMode,
      hasLocalMedia: true,
      hasRemoteMedia: false,
      sinceUnixMs: Date.now(),
    };
    publish(connecting);
    if (signaling && selfPeerId && pendingOfferSdp) {
      await publishAnswer();
      publish({
        ...connecting,
        phase: "connected",
        sinceUnixMs: Date.now(),
      });
      markRemoteMedia();
    } else {
      settleLocalPreview(connecting.callId);
    }
    return ports.getStatus();
  };

  if (signaling && selfPeerId) {
    unsubSignal = signaling.subscribe(onSignal);
  }

  void unsubSignal;

  return ports;
};
