import { describe, expect, it } from "vitest";
import {
  isTypingTarget,
  stepConversationSelection,
} from "./step-conversation-selection";

describe("stepConversationSelection (R8)", () => {
  const ids = ["a", "b", "c"];

  it("steps next/prev with clamp", () => {
    expect(stepConversationSelection(ids, null, "next")).toBe("a");
    expect(stepConversationSelection(ids, "a", "next")).toBe("b");
    expect(stepConversationSelection(ids, "c", "next")).toBe("c");
    expect(stepConversationSelection(ids, null, "prev")).toBe("c");
    expect(stepConversationSelection(ids, "c", "prev")).toBe("b");
    expect(stepConversationSelection(ids, "a", "prev")).toBe("a");
  });

  it("returns null for empty list", () => {
    expect(stepConversationSelection([], "a", "next")).toBeNull();
  });

  it("detects typing targets", () => {
    const input = { tagName: "INPUT", isContentEditable: false } as unknown as HTMLElement;
    const div = { tagName: "DIV", isContentEditable: false } as unknown as HTMLElement;
    expect(isTypingTarget(input)).toBe(true);
    expect(isTypingTarget(div)).toBe(false);
    expect(isTypingTarget(null)).toBe(false);
  });
});
