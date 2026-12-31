/**
 * U23 — fixed presentational reaction emoji set.
 * ≠ Soft L3 invent · ≠ reaction sync Pass · ≠ Tor Verified.
 */

export const MESSAGE_REACTION_EMOJI = [
  "\u{1F44D}",
  "\u{2764}\u{FE0F}",
  "\u{1F602}",
  "\u{1F525}",
  "\u{1F44F}",
] as const;

export type MessageReactionEmoji = (typeof MESSAGE_REACTION_EMOJI)[number];

export const isMessageReactionEmoji = (value: string): value is MessageReactionEmoji => (
  (MESSAGE_REACTION_EMOJI as ReadonlyArray<string>).includes(value)
);
