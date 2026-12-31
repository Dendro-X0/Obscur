/**
 * R5c — remaster voice call signal codec (T3 plaintext slot).
 * Pattern mirrors H-dc trust invite · ≠ stranger hitch Pass from codec alone.
 */

import type { VoiceSignalMessage } from "./signaling";

export const VOICE_SIGNAL_PREFIX = "obscur.voice.signal.v1:";
export const VOICE_SIGNAL_VERSION = 1 as const;

const normalizePeer = (value: string): string => value.trim().toLowerCase();

export const encodeVoiceSignal = (message: VoiceSignalMessage): string => {
  const base = {
    v: VOICE_SIGNAL_VERSION,
    kind: message.kind,
    callId: message.callId.trim(),
    fromPeerId: normalizePeer(message.fromPeerId),
    toPeerId: normalizePeer(message.toPeerId),
  };
  if (!base.callId || !base.fromPeerId || !base.toPeerId || base.fromPeerId === base.toPeerId) {
    throw new Error("voice_signal_peers_required");
  }
  if (message.kind === "offer") {
    return `${VOICE_SIGNAL_PREFIX}${JSON.stringify({
      ...base,
      sdp: message.sdp,
      callType: message.callType,
    })}`;
  }
  if (message.kind === "answer") {
    return `${VOICE_SIGNAL_PREFIX}${JSON.stringify({
      ...base,
      sdp: message.sdp,
    })}`;
  }
  return `${VOICE_SIGNAL_PREFIX}${JSON.stringify({
    ...base,
    candidate: message.candidate,
  })}`;
};

export const isVoiceSignalPlaintext = (plaintext: string): boolean => (
  plaintext.trim().startsWith(VOICE_SIGNAL_PREFIX)
);

export const decodeVoiceSignal = (plaintext: string): VoiceSignalMessage | null => {
  const raw = plaintext.trim();
  if (!raw.startsWith(VOICE_SIGNAL_PREFIX)) {
    return null;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.slice(VOICE_SIGNAL_PREFIX.length));
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object") {
    return null;
  }
  const row = parsed as Record<string, unknown>;
  if (row.v !== VOICE_SIGNAL_VERSION) {
    return null;
  }
  const kind = row.kind;
  const callId = typeof row.callId === "string" ? row.callId.trim() : "";
  const fromPeerId = typeof row.fromPeerId === "string" ? normalizePeer(row.fromPeerId) : "";
  const toPeerId = typeof row.toPeerId === "string" ? normalizePeer(row.toPeerId) : "";
  if (!callId || !fromPeerId || !toPeerId || fromPeerId === toPeerId) {
    return null;
  }
  if (kind === "offer") {
    const sdp = typeof row.sdp === "string" ? row.sdp : "";
    const callType = row.callType === "video" ? "video" : "voice";
    return { kind: "offer", callId, fromPeerId, toPeerId, sdp, callType };
  }
  if (kind === "answer") {
    const sdp = typeof row.sdp === "string" ? row.sdp : "";
    return { kind: "answer", callId, fromPeerId, toPeerId, sdp };
  }
  if (kind === "ice") {
    const candidate = typeof row.candidate === "string"
      ? row.candidate
      : row.candidate === null
        ? null
        : null;
    return { kind: "ice", callId, fromPeerId, toPeerId, candidate };
  }
  return null;
};
