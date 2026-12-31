/**
 * Trusted-peer reaction marker over DM carrier (dual-profile remaster).
 * Lab in-process bus dies across WebView partitions · this wire closes L0 gap.
 * ≠ Continuity / reaction sync Pass invent · Soft L3 invent false.
 */

import type { MessageReactionEmoji } from "./chrome/message-reaction-emoji";
import { MESSAGE_REACTION_EMOJI } from "./chrome/message-reaction-emoji";

export const REACTION_WIRE_V1_PREFIX = "obscur-react-v1:" as const;

export type ReactionWireV1Payload = Readonly<{
  v: 1;
  messageId: string;
  emoji: MessageReactionEmoji;
  active: boolean;
}>;

const isKnownEmoji = (value: string): value is MessageReactionEmoji => (
  (MESSAGE_REACTION_EMOJI as ReadonlyArray<string>).includes(value)
);

export const encodeReactionWireV1 = (
  params: Readonly<{
    messageId: string;
    emoji: MessageReactionEmoji;
    active: boolean;
  }>,
): string => {
  const payload: ReactionWireV1Payload = {
    v: 1,
    messageId: params.messageId.trim(),
    emoji: params.emoji,
    active: params.active === true,
  };
  return `${REACTION_WIRE_V1_PREFIX}${JSON.stringify(payload)}`;
};

export const decodeReactionWireV1 = (raw: string): ReactionWireV1Payload | null => {
  const trimmed = raw.trim();
  if (!trimmed.startsWith(REACTION_WIRE_V1_PREFIX)) {
    return null;
  }
  try {
    const parsed = JSON.parse(trimmed.slice(REACTION_WIRE_V1_PREFIX.length)) as Partial<ReactionWireV1Payload>;
    if (parsed.v !== 1 || typeof parsed.messageId !== "string" || typeof parsed.emoji !== "string") {
      return null;
    }
    const messageId = parsed.messageId.trim();
    if (!messageId || !isKnownEmoji(parsed.emoji)) {
      return null;
    }
    return {
      v: 1,
      messageId,
      emoji: parsed.emoji,
      active: parsed.active === true,
    };
  } catch {
    return null;
  }
};

export const isReactionWireV1Body = (body: string): boolean => (
  body.trim().startsWith(REACTION_WIRE_V1_PREFIX)
);
