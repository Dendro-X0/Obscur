import { describe, expect, it } from "vitest";
import { formatConversationRowPresenceChip } from "./format-conversation-row-presence-chip";

describe("formatConversationRowPresenceChip", () => {
  it("labels offline · empty otherwise", () => {
    expect(formatConversationRowPresenceChip("offline")).toBe("Offline");
    expect(formatConversationRowPresenceChip("online")).toBe("");
    expect(formatConversationRowPresenceChip("unknown")).toBe("");
    expect(formatConversationRowPresenceChip(null)).toBe("");
  });
});
