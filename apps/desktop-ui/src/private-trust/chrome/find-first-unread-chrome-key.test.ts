import { describe, expect, it } from "vitest";
import {
  findFirstUnreadChromeKey,
  findFirstUnreadMessageId,
} from "./find-first-unread-chrome-key";

describe("findFirstUnreadChromeKey", () => {
  it("returns null when first unread is missing", () => {
    expect(findFirstUnreadChromeKey({})).toBeNull();
    expect(findFirstUnreadChromeKey({ firstUnreadMessageId: "  " })).toBeNull();
    expect(findFirstUnreadMessageId({ firstUnreadMessageId: null })).toBeNull();
  });

  it("returns unread chrome key and trimmed message id", () => {
    expect(findFirstUnreadChromeKey({ firstUnreadMessageId: " msg-1 " })).toBe(
      "unread:msg-1",
    );
    expect(findFirstUnreadMessageId({ firstUnreadMessageId: " msg-1 " })).toBe(
      "msg-1",
    );
  });
});
