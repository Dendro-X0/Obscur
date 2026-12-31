import { describe, expect, it } from "vitest";
import { createLabMessageSearchPorts } from "./lab-message-search-ports";
import {
  indexDmThreadIntoLabSearch,
  indexGroupThreadIntoLabSearch,
  isLabMessageSearchPorts,
  mapDmRowToLabSearchDocument,
  mapGroupRowToLabSearchDocument,
  tryIndexLabSearchDocuments,
} from "./lab-message-search-live-index";
import type { MessageSearchPorts } from "./message-search-ports";

describe("F1a lab message-search live index", () => {
  it("maps DM + group rows and indexes into lab ports", async () => {
    const lab = createLabMessageSearchPorts();
    expect(isLabMessageSearchPorts(lab)).toBe(true);

    const dmDoc = mapDmRowToLabSearchDocument({
      id: "e-dm-1",
      conversationId: "peer-a",
      body: "hello lab search needle",
      direction: "out",
      sentAtUnixMs: 1_000,
      deliveryStatus: "accepted",
      attachment: {
        quarantineItemId: "q1",
        fileName: "sunset-mountain.mp4",
        mimeType: "video/mp4",
        contentAvailabilityState: "available",
        byteLength: 12,
      },
    });
    expect(dmDoc?.source).toBe("dm");
    expect(dmDoc?.senderPubkey).toBe("self");
    expect(dmDoc?.plaintext).toContain("sunset-mountain.mp4");
    expect(dmDoc?.plaintext).toContain("video/mp4");

    const groupDoc = mapGroupRowToLabSearchDocument({
      eventId: "e-g-1",
      groupId: "room-1",
      senderPubkey: "spk",
      plaintext: "group lab search needle",
      createdAtUnixMs: 2_000,
      receivedAtUnixMs: 2_000,
    });
    expect(groupDoc?.source).toBe("group");

    expect(tryIndexLabSearchDocuments(lab, [dmDoc, groupDoc])).toBe(2);
    const hits = await lab.search("needle");
    expect(hits.map((h) => h.eventId).sort()).toEqual(["e-dm-1", "e-g-1"]);
  });

  it("no-ops on native-shaped ports without indexDocument", async () => {
    const nativeOnly: MessageSearchPorts = {
      search: async () => [],
    };
    expect(isLabMessageSearchPorts(nativeOnly)).toBe(false);
    expect(indexDmThreadIntoLabSearch(nativeOnly, [{
      id: "e1",
      conversationId: "c1",
      body: "x",
      direction: "in",
      sentAtUnixMs: 1,
      deliveryStatus: "accepted",
    }])).toBe(0);
    expect(indexGroupThreadIntoLabSearch(nativeOnly, [{
      eventId: "g1",
      groupId: "r1",
      senderPubkey: "s",
      plaintext: "y",
      createdAtUnixMs: 1,
      receivedAtUnixMs: 1,
    }])).toBe(0);
  });
});
