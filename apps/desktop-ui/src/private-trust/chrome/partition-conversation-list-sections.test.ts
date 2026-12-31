import { describe, expect, it } from "vitest";
import { partitionConversationListSections } from "./partition-conversation-list-sections";

describe("partitionConversationListSections", () => {
  it("returns empty when no rows", () => {
    expect(partitionConversationListSections([], ["a"])).toEqual([]);
  });

  it("splits pinned vs chats and labels Chats when pinned present", () => {
    const sections = partitionConversationListSections(
      [{ id: "a" }, { id: "b" }, { id: "c" }],
      new Set(["b"]),
    );
    expect(sections).toEqual([
      { id: "pinned", label: "Pinned", rows: [{ id: "b" }] },
      { id: "chats", label: "Chats", rows: [{ id: "a" }, { id: "c" }] },
    ]);
  });

  it("omits Pinned section when none pinned", () => {
    const sections = partitionConversationListSections(
      [{ id: "a" }],
      [],
    );
    expect(sections).toEqual([
      { id: "chats", label: "Chats", rows: [{ id: "a" }] },
    ]);
  });

  it("honors restLabel for Groups Rooms chrome", () => {
    const sections = partitionConversationListSections(
      [{ id: "a" }, { id: "b" }],
      ["a"],
      { restLabel: "Rooms" },
    );
    expect(sections.map((section) => section.label)).toEqual(["Pinned", "Rooms"]);
  });
});
