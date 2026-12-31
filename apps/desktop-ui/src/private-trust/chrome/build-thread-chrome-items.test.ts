import { describe, expect, it } from "vitest";
import { buildThreadChromeItems } from "./build-thread-chrome-items";

describe("buildThreadChromeItems (U5)", () => {
  const noon = (isoDate: string): number => Date.parse(`${isoDate}T12:00:00`);

  it("inserts day separators and optional unread divider", () => {
    const items = buildThreadChromeItems(
      [
        { id: "a", sentAtUnixMs: noon("2026-11-21") },
        { id: "b", sentAtUnixMs: noon("2026-11-22") },
        { id: "c", sentAtUnixMs: noon("2026-11-22") + 1000 },
      ],
      {
        nowUnixMs: noon("2026-11-22"),
        firstUnreadMessageId: "b",
      },
    );
    expect(items.map((item) => item.kind)).toEqual([
      "day",
      "message",
      "day",
      "unread",
      "message",
      "message",
    ]);
    expect(items[0]).toEqual(expect.objectContaining({ kind: "day", label: "Yesterday" }));
    expect(items[2]).toEqual(expect.objectContaining({ kind: "day", label: "Today" }));
    expect(items[3]).toEqual({ kind: "unread", key: "unread:b" });
  });

  it("MB1b skips duplicate message ids", () => {
    const items = buildThreadChromeItems([
      { id: "same", sentAtUnixMs: noon("2026-11-22") },
      { id: "same", sentAtUnixMs: noon("2026-11-22") + 60_000 },
      { id: "other", sentAtUnixMs: noon("2026-11-22") + 120_000 },
    ], { nowUnixMs: noon("2026-11-22") });
    expect(items.filter((item) => item.kind === "message")).toHaveLength(2);
    expect(items.map((item) => ("message" in item ? item.message.id : item.key))).toEqual([
      expect.stringMatching(/^day:/),
      "same",
      "other",
    ]);
  });
});
