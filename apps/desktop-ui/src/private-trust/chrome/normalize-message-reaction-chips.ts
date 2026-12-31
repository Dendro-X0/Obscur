/**
 * U23 — presentational reaction chip rows from emoji→count map.
 * ≠ Soft L3 invent · ≠ reaction sync Pass · ≠ Tor Verified.
 */

import {
  isMessageReactionEmoji,
  type MessageReactionEmoji,
} from "./message-reaction-emoji";

export type MessageReactionChip = Readonly<{
  emoji: MessageReactionEmoji;
  count: number;
}>;

export const normalizeMessageReactionChips = (
  reactions: Readonly<Partial<Record<string, number>>> | null | undefined,
): ReadonlyArray<MessageReactionChip> => {
  if (!reactions) {
    return [];
  }
  const rows: MessageReactionChip[] = [];
  for (const [emoji, count] of Object.entries(reactions)) {
    if (!isMessageReactionEmoji(emoji)) {
      continue;
    }
    if (typeof count !== "number" || !Number.isFinite(count) || count <= 0) {
      continue;
    }
    rows.push({ emoji, count: Math.floor(count) });
  }
  return rows;
};
