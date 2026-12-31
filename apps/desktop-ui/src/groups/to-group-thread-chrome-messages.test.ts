import { describe, expect, it } from "vitest";
import { toGroupThreadChromeMessages } from "./to-group-thread-chrome-messages";

describe("toGroupThreadChromeMessages", () => {
  it("maps eventId/createdAtUnixMs onto chrome id/sentAtUnixMs", () => {
    const mapped = toGroupThreadChromeMessages([
      {
        eventId: "e1",
        groupId: "g1",
        senderPubkey: "abc",
        plaintext: "hi",
        createdAtUnixMs: 100,
        receivedAtUnixMs: 101,
      },
    ]);
    expect(mapped).toEqual([
      {
        eventId: "e1",
        groupId: "g1",
        senderPubkey: "abc",
        plaintext: "hi",
        createdAtUnixMs: 100,
        receivedAtUnixMs: 101,
        id: "e1",
        sentAtUnixMs: 100,
      },
    ]);
  });
});
