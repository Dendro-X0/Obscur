/**
 * R5b — remaster voice signaling port (SDP/ICE).
 * Lab bus = in-process loopback · ≠ stranger hitch Pass.
 */

export type VoiceSignalCallType = "voice" | "video";

export type VoiceSignalMessage =
  | Readonly<{
    kind: "offer";
    callId: string;
    fromPeerId: string;
    toPeerId: string;
    sdp: string;
    callType: VoiceSignalCallType;
  }>
  | Readonly<{
    kind: "answer";
    callId: string;
    fromPeerId: string;
    toPeerId: string;
    sdp: string;
  }>
  | Readonly<{
    kind: "ice";
    callId: string;
    fromPeerId: string;
    toPeerId: string;
    candidate: string | null;
  }>;

export type VoiceSignalingPort = Readonly<{
  publish: (message: VoiceSignalMessage) => void;
  subscribe: (listener: (message: VoiceSignalMessage) => void) => () => void;
}>;

/** In-process fan-out bus for loopback L1 hitch proofs. */
export const createLabSignalingBus = (): VoiceSignalingPort => {
  const listeners = new Set<(message: VoiceSignalMessage) => void>();
  return {
    publish: (message) => {
      for (const listener of [...listeners]) {
        listener(message);
      }
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
};
