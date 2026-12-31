import { describe, expect, it } from "vitest";
import { splitReplyQuotedBody } from "./split-reply-quoted-body";

describe("splitReplyQuotedBody", () => {
  it("returns full body when no quote prefix", () => {
    expect(splitReplyQuotedBody("hello")).toEqual({
      quoteSnippet: "",
      remainder: "hello",
    });
  });

  it("splits leading quote lines and blank separator", () => {
    expect(splitReplyQuotedBody("> prior\n\nhello")).toEqual({
      quoteSnippet: "prior",
      remainder: "hello",
    });
  });

  it("keeps multi-line quotes", () => {
    expect(splitReplyQuotedBody("> a\n> b\n\nok")).toEqual({
      quoteSnippet: "a\nb",
      remainder: "ok",
    });
  });

  it("allows quote-only body", () => {
    expect(splitReplyQuotedBody("> only")).toEqual({
      quoteSnippet: "only",
      remainder: "",
    });
  });
});
