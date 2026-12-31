import { describe, expect, it } from "vitest";
import {
  collapseLongMessageBody,
  LONG_MESSAGE_COLLAPSE_CHARS,
  shouldCollapseLongMessage,
} from "./long-message-body";

describe("long-message-body (R83)", () => {
  it("detects long bodies", () => {
    expect(shouldCollapseLongMessage("short")).toBe(false);
    expect(shouldCollapseLongMessage("x".repeat(LONG_MESSAGE_COLLAPSE_CHARS + 1))).toBe(true);
  });

  it("collapses unless expanded", () => {
    const body = "y".repeat(LONG_MESSAGE_COLLAPSE_CHARS + 20);
    const collapsed = collapseLongMessageBody(body, false);
    expect(collapsed.endsWith("…")).toBe(true);
    expect(collapsed.length).toBe(LONG_MESSAGE_COLLAPSE_CHARS + 1);
    expect(collapseLongMessageBody(body, true)).toBe(body);
  });
});
