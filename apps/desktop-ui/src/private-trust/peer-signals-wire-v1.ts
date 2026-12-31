/**
 * Trusted-peer typing / presence / delivery markers over DM carrier.
 * Lab in-process peer-bus dies across WebView partitions · this wire closes L0 gap.
 * ≠ Continuity / typing sync Pass invent · Soft L3 invent false.
 */

export const PEER_SIGNALS_WIRE_V1_PREFIX = "obscur-peer-sig-v1:" as const;

export type PeerSignalsWireV1Typing = Readonly<{
  v: 1;
  kind: "typing";
  isTyping: boolean;
}>;

export type PeerSignalsWireV1Presence = Readonly<{
  v: 1;
  kind: "presence";
  lastSeenAtMs: number;
}>;

export type PeerSignalsWireV1Delivery = Readonly<{
  v: 1;
  kind: "delivery";
  messageEventId: string;
}>;

export type PeerSignalsWireV1Payload =
  | PeerSignalsWireV1Typing
  | PeerSignalsWireV1Presence
  | PeerSignalsWireV1Delivery;

export const encodePeerSignalsTypingWireV1 = (
  params: Readonly<{ isTyping: boolean }>,
): string => {
  const payload: PeerSignalsWireV1Typing = {
    v: 1,
    kind: "typing",
    isTyping: params.isTyping === true,
  };
  return `${PEER_SIGNALS_WIRE_V1_PREFIX}${JSON.stringify(payload)}`;
};

export const encodePeerSignalsPresenceWireV1 = (
  params: Readonly<{ lastSeenAtMs: number }>,
): string => {
  const payload: PeerSignalsWireV1Presence = {
    v: 1,
    kind: "presence",
    lastSeenAtMs: Math.trunc(params.lastSeenAtMs),
  };
  return `${PEER_SIGNALS_WIRE_V1_PREFIX}${JSON.stringify(payload)}`;
};

export const encodePeerSignalsDeliveryWireV1 = (
  params: Readonly<{ messageEventId: string }>,
): string => {
  const payload: PeerSignalsWireV1Delivery = {
    v: 1,
    kind: "delivery",
    messageEventId: params.messageEventId.trim(),
  };
  return `${PEER_SIGNALS_WIRE_V1_PREFIX}${JSON.stringify(payload)}`;
};

export const decodePeerSignalsWireV1 = (raw: string): PeerSignalsWireV1Payload | null => {
  const trimmed = raw.trim();
  if (!trimmed.startsWith(PEER_SIGNALS_WIRE_V1_PREFIX)) {
    return null;
  }
  try {
    const parsed = JSON.parse(
      trimmed.slice(PEER_SIGNALS_WIRE_V1_PREFIX.length),
    ) as Partial<PeerSignalsWireV1Payload> & { kind?: string };
    if (parsed.v !== 1 || typeof parsed.kind !== "string") {
      return null;
    }
    if (parsed.kind === "typing") {
      return { v: 1, kind: "typing", isTyping: parsed.isTyping === true };
    }
    if (parsed.kind === "presence") {
      const lastSeenAtMs = typeof parsed.lastSeenAtMs === "number"
        ? Math.trunc(parsed.lastSeenAtMs)
        : NaN;
      if (!Number.isFinite(lastSeenAtMs) || lastSeenAtMs <= 0) {
        return null;
      }
      return { v: 1, kind: "presence", lastSeenAtMs };
    }
    if (parsed.kind === "delivery") {
      const messageEventId = typeof parsed.messageEventId === "string"
        ? parsed.messageEventId.trim()
        : "";
      if (!messageEventId) {
        return null;
      }
      return { v: 1, kind: "delivery", messageEventId };
    }
    return null;
  } catch {
    return null;
  }
};

export const isPeerSignalsWireV1Body = (body: string): boolean => (
  body.trim().startsWith(PEER_SIGNALS_WIRE_V1_PREFIX)
);
