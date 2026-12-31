import { describe, expect, it } from "vitest";
import { buildConversationListScopeChips } from "./build-conversation-list-scope-chips";
import { formatConversationListActiveScopeSummary } from "./format-conversation-list-active-scope-summary";

describe("formatConversationListActiveScopeSummary", () => {
  it("returns empty when no scopes active", () => {
    expect(formatConversationListActiveScopeSummary(buildConversationListScopeChips({}))).toBe("");
  });

  it("joins active scope labels", () => {
    const chips = buildConversationListScopeChips({
      unreadOnly: true,
      pinnedOnly: true,
    });
    expect(formatConversationListActiveScopeSummary(chips)).toBe("Filtering: Unread · Pinned");
  });
});
