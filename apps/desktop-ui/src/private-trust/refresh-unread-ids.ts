/**
 * K54 — refresh remaster unread ids from PrivateTrustHomePorts when present.
 * Ports-only when listUnreadConversationIds succeeds (subtract localStorage merge dual invent).
 * Soft L3 invent / push invent not claimed.
 */

import { listUnreadConversations } from "./conversation-unread";
import type { PrivateTrustHomePorts } from "./ports";

export const refreshUnreadIds = async (
  ports: PrivateTrustHomePorts,
  profileId: string,
  setUnreadIds: (ids: ReadonlyArray<string>) => void,
): Promise<void> => {
  if (ports.listUnreadConversationIds) {
    try {
      const fromPorts = await ports.listUnreadConversationIds();
      setUnreadIds(fromPorts);
      return;
    } catch {
      // Fall through to local residue when ports fail.
    }
  }
  setUnreadIds(listUnreadConversations(profileId));
};
