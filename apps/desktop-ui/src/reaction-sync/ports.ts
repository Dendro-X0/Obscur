/**
 * RSP1b — remaster reaction peer wire ports.
 * Lab peer-bus ≠ carrier Pass · ≠ Soft L3 invent · REACTION_SYNC_CLAIMABLE false until RSP1c.
 */

import type { MessageReactionEmoji } from "../private-trust/chrome/message-reaction-emoji";
import type { MessageReactionMap } from "../private-trust/message-reactions";

export type ReactionSyncPublishParams = Readonly<{
  profileId: string;
  messageId: string;
  emoji: MessageReactionEmoji;
  /** true = add/toggle on · false = clear this emoji */
  active: boolean;
  /**
   * L0 dual-profile — conversation peer for DM-carrier publish.
   * Omit ⇒ local bus only (in-process) · ≠ Continuity invent.
   */
  conversationId?: string;
}>;

export type ReactionSyncPorts = Readonly<{
  /** Outbound peer-path publish (not localStorage residue alone). */
  publishReaction: (params: ReactionSyncPublishParams) => Promise<void>;
  /** Inbound hydrate snapshot for one message from peer bus / carrier. */
  hydrateReactions: (
    profileId: string,
    messageId: string,
  ) => Promise<MessageReactionMap>;
  /** Merge peer snapshot into local view store (device-local still separate). */
  applyHydratedReactions: (
    profileId: string,
    messageId: string,
    reactions: MessageReactionMap,
  ) => Promise<MessageReactionMap>;
}>;
