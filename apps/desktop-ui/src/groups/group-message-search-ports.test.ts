import { describe, expect, it } from "vitest";
import { createLabMessageSearchPorts } from "../search/lab-message-search-ports";
import {
  createGroupPreferringMessageSearchPorts,
  isGroupSearchHit,
} from "./group-message-search-ports";

describe("group-message-search-ports (R65)", () => {
  it("prefers group-sourced hits when present", async () => {
    const lab = createLabMessageSearchPorts({
      documents: [
        {
          source: "dm",
          eventId: "dm-1",
          scopeId: "peer-a",
          senderPubkey: "self",
          plaintext: "hello team",
          createdAt: 1,
        },
        {
          source: "group",
          eventId: "g-1",
          scopeId: "room-a",
          senderPubkey: "self",
          plaintext: "hello team room",
          createdAt: 2,
        },
      ],
    });
    const ports = createGroupPreferringMessageSearchPorts(lab);
    const hits = await ports.search("hello");
    expect(hits).toHaveLength(1);
    expect(hits[0]?.source).toBe("group");
    expect(hits[0]?.scopeId).toBe("room-a");
    expect(isGroupSearchHit(hits[0]!)).toBe(true);
  });

  it("falls back to full corpus when no group hits", async () => {
    const lab = createLabMessageSearchPorts({
      documents: [
        {
          source: "dm",
          eventId: "dm-1",
          scopeId: "peer-a",
          senderPubkey: "self",
          plaintext: "solo note",
          createdAt: 1,
        },
      ],
    });
    const ports = createGroupPreferringMessageSearchPorts(lab);
    const hits = await ports.search("solo");
    expect(hits).toHaveLength(1);
    expect(hits[0]?.source).toBe("dm");
  });
});
