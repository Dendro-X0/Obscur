import { describe, expect, it } from "vitest";
import { createLabMessageSearchPorts } from "./lab-message-search-ports";

describe("createLabMessageSearchPorts (R25 / R50)", () => {
  it("returns empty hits when corpus empty", async () => {
    const ports = createLabMessageSearchPorts();
    await expect(ports.search("hello")).resolves.toEqual([]);
  });

  it("indexes documents and returns substring hits", async () => {
    const ports = createLabMessageSearchPorts({
      documents: [{
        source: "dm",
        eventId: "e1",
        scopeId: "peer-alice",
        senderPubkey: "peer-alice",
        plaintext: "hello vault",
        createdAt: 1,
      }],
    });
    ports.indexDocument({
      source: "group",
      eventId: "e2",
      scopeId: "room-1",
      senderPubkey: "lab-self",
      plaintext: "team sync note",
      createdAt: 2,
    });
    const hits = await ports.search("vault");
    expect(hits).toHaveLength(1);
    expect(hits[0]?.eventId).toBe("e1");
    expect(hits[0]?.scopeId).toBe("peer-alice");
    const groupHits = await ports.search("sync");
    expect(groupHits).toHaveLength(1);
    expect(groupHits[0]?.source).toBe("group");
    ports.clearDocuments();
    await expect(ports.search("vault")).resolves.toEqual([]);
  });
});
