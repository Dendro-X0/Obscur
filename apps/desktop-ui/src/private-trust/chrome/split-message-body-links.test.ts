import { describe, expect, it } from "vitest";
import { splitMessageBodyLinks } from "./split-message-body-links";

describe("splitMessageBodyLinks", () => {
  it("returns empty for empty body", () => {
    expect(splitMessageBodyLinks("")).toEqual([]);
  });

  it("keeps plain text as a single segment", () => {
    expect(splitMessageBodyLinks("hello there")).toEqual([
      { kind: "text", value: "hello there" },
    ]);
  });

  it("splits http(s) links and strips trailing punctuation from href", () => {
    expect(splitMessageBodyLinks("see https://example.com/path), ok")).toEqual([
      { kind: "text", value: "see " },
      { kind: "link", value: "https://example.com/path", href: "https://example.com/path" },
      { kind: "text", value: "), ok" },
    ]);
  });

  it("supports multiple links", () => {
    const segments = splitMessageBodyLinks(
      "a http://a.test b https://b.test/c",
    );
    expect(segments.filter((s) => s.kind === "link")).toHaveLength(2);
  });
});
