import { describe, expect, it } from "vitest";
import { buildMessageBubbleOverflowItems } from "./build-message-bubble-overflow-items";

describe("buildMessageBubbleOverflowItems", () => {
  it("returns empty when no actions available", () => {
    expect(buildMessageBubbleOverflowItems({})).toEqual([]);
  });

  it("includes only enabled actions · star label flips", () => {
    expect(buildMessageBubbleOverflowItems({
      canReply: true,
      canCopy: true,
      canStar: true,
      starred: true,
      canReact: true,
      canDeleteLocal: true,
    })).toEqual([
      { id: "reply", label: "Reply" },
      { id: "copy", label: "Copy" },
      { id: "star", label: "Unstar" },
      { id: "react", label: "React" },
      { id: "deleteLocal", label: "Delete locally" },
    ]);
  });
});
