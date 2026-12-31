import { describe, expect, it } from "vitest";
import { formatConversationRowPresenceDetail } from "./format-conversation-row-presence-detail";

describe("formatConversationRowPresenceDetail", () => {
  it("labels active / viewed crumbs · empty for offline/empty", () => {
    expect(formatConversationRowPresenceDetail({
      label: "just now",
      tone: "online",
      kind: "just_now",
    })).toBe("Viewed Just now");
    expect(formatConversationRowPresenceDetail({
      label: "online",
      tone: "online",
      kind: "online",
    })).toBe("Active now");
    expect(formatConversationRowPresenceDetail({
      label: "seen 12m ago",
      tone: "away",
      kind: "seen_m",
      n: 12,
    })).toBe("Viewed 12m ago");
    expect(formatConversationRowPresenceDetail({
      label: "seen 1h ago",
      tone: "away",
      kind: "seen_h",
      n: 1,
    })).toBe("Viewed 1h ago");
    expect(formatConversationRowPresenceDetail({
      label: "offline",
      tone: "offline",
      kind: "offline",
    })).toBe("");
    expect(formatConversationRowPresenceDetail({
      label: "",
      tone: "unknown",
      kind: "empty",
    })).toBe("");
    expect(formatConversationRowPresenceDetail(null)).toBe("");
  });
});
