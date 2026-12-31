import { describe, expect, it } from "vitest";
import {
  formatReplyQuotedPlaintext,
  truncateReplySnippet,
} from "./reply-quote-cue";

describe("reply-quote-cue (R70)", () => {
  it("truncates long snippets", () => {
    const long = "a".repeat(200);
    const snippet = truncateReplySnippet(long, 20);
    expect(snippet.length).toBeLessThanOrEqual(20);
    expect(snippet.endsWith("…")).toBe(true);
  });

  it("formats quoted plaintext with draft", () => {
    expect(
      formatReplyQuotedPlaintext(
        { messageId: "m1", body: "hello world" },
        "  my reply  ",
      ),
    ).toBe("> hello world\n\nmy reply");
  });

  it("passes through draft when cue missing", () => {
    expect(formatReplyQuotedPlaintext(null, " alone ")).toBe("alone");
  });
});
