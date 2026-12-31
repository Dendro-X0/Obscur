import { describe, expect, it } from "vitest";
import {
  compareConversationListRows,
  nextConversationListSort,
} from "./conversation-list-sort";

describe("conversation-list-sort (R102)", () => {
  const a = { peerLabel: "Zed", updatedAtUnixMs: 10 };
  const b = { peerLabel: "Ann", updatedAtUnixMs: 30 };

  it("compares newest", () => {
    expect(compareConversationListRows(a, b, "newest")).toBeGreaterThan(0);
  });

  it("compares name-asc", () => {
    expect(compareConversationListRows(a, b, "name-asc")).toBeGreaterThan(0);
  });

  it("cycles sort modes", () => {
    expect(nextConversationListSort("newest")).toBe("oldest");
    expect(nextConversationListSort("name-desc")).toBe("newest");
  });
});
