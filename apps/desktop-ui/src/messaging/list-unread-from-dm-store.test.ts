import { describe, expect, it } from "vitest";
import {
  listUnreadConversationIdsFromDmStore,
  mergeUnreadConversationIds,
} from "./list-unread-from-dm-store";

describe("listUnreadConversationIdsFromDmStore (K52)", () => {
  it("keeps only rows with unreadCount > 0", () => {
    expect(listUnreadConversationIdsFromDmStore([
      {
        id: "Peer-A",
        peerPubkey: "a",
        lastEventId: null,
        lastMessageAt: 1,
        lastPlaintextPreview: null,
        unreadCount: 2,
      },
      {
        id: "peer-b",
        peerPubkey: "b",
        lastEventId: null,
        lastMessageAt: 2,
        lastPlaintextPreview: null,
        unreadCount: 0,
      },
    ])).toEqual(["peer-a"]);
  });
});

describe("mergeUnreadConversationIds (K52)", () => {
  it("unions kernel + local without dupes", () => {
    expect(mergeUnreadConversationIds(["Peer-A", "peer-b"], ["peer-a", "peer-c"])).toEqual([
      "peer-a",
      "peer-b",
      "peer-c",
    ]);
  });
});
