import { describe, expect, it } from "vitest";
import { buildConversationListScopeChips } from "./build-conversation-list-scope-chips";

describe("buildConversationListScopeChips", () => {
  it("returns six chips with default inactive", () => {
    const chips = buildConversationListScopeChips({});
    expect(chips).toHaveLength(6);
    expect(chips.every((chip) => chip.active === false)).toBe(true);
    expect(chips.map((chip) => chip.id)).toEqual([
      "unread",
      "muted",
      "hideMuted",
      "pinned",
      "drafts",
      "notes",
    ]);
  });

  it("marks active scopes from flags", () => {
    const chips = buildConversationListScopeChips({
      unreadOnly: true,
      pinnedOnly: true,
    });
    expect(chips.find((chip) => chip.id === "unread")?.active).toBe(true);
    expect(chips.find((chip) => chip.id === "pinned")?.active).toBe(true);
    expect(chips.find((chip) => chip.id === "muted")?.active).toBe(false);
  });
});
