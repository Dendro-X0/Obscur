import { describe, expect, it } from "vitest";
import {
  NARROW_MESSENGER_MAX_WIDTH_PX,
  resolveNarrowMessengerPane,
} from "./narrow-messenger-pane";

describe("resolveNarrowMessengerPane", () => {
  it("returns split when not narrow", () => {
    expect(
      resolveNarrowMessengerPane({
        narrow: false,
        activeConversationId: "peer-a",
      }),
    ).toBe("split");
    expect(
      resolveNarrowMessengerPane({
        narrow: false,
        activeConversationId: null,
      }),
    ).toBe("split");
  });

  it("returns list when narrow and no selection", () => {
    expect(
      resolveNarrowMessengerPane({
        narrow: true,
        activeConversationId: null,
      }),
    ).toBe("list");
    expect(
      resolveNarrowMessengerPane({
        narrow: true,
        activeConversationId: "   ",
      }),
    ).toBe("list");
  });

  it("returns thread when narrow and selected", () => {
    expect(
      resolveNarrowMessengerPane({
        narrow: true,
        activeConversationId: "peer-a",
      }),
    ).toBe("thread");
  });

  it("pins remaster breakpoint at MASTER bp-narrow 768", () => {
    expect(NARROW_MESSENGER_MAX_WIDTH_PX).toBe(768);
  });
});
