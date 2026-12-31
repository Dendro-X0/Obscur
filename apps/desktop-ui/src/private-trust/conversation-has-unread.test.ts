/**
 * K56 — row unreadCount ∪ unreadIds.
 */
import { describe, expect, it } from "vitest";
import {
  conversationHasUnread,
  conversationUnreadBadgeCount,
} from "./conversation-has-unread";

describe("conversationHasUnread (K56)", () => {
  it("true when kernel unreadCount > 0 even if unreadIds empty", () => {
    expect(conversationHasUnread({ id: "Peer-A", unreadCount: 2 }, [])).toBe(true);
    expect(conversationUnreadBadgeCount({ id: "Peer-A", unreadCount: 2 }, [])).toBe(2);
  });

  it("true when id in unreadIds and unreadCount missing/zero", () => {
    expect(conversationHasUnread({ id: "Peer-A" }, ["peer-a"])).toBe(true);
    expect(conversationHasUnread({ id: "Peer-A", unreadCount: 0 }, ["peer-a"])).toBe(true);
    expect(conversationUnreadBadgeCount({ id: "Peer-A" }, ["peer-a"])).toBe(1);
  });

  it("false when neither kernel nor chrome marks unread", () => {
    expect(conversationHasUnread({ id: "peer-a", unreadCount: 0 }, [])).toBe(false);
    expect(conversationUnreadBadgeCount({ id: "peer-a" }, [])).toBe(0);
  });
});
