import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { TypingIndicatorSurface } from "./TypingIndicatorSurface";

describe("TypingIndicatorSurface", () => {
  it("renders donor typing label and hides blank", () => {
    const html = renderToStaticMarkup(
      createElement(TypingIndicatorSurface, { label: "Alice is typing" }),
    );
    expect(html).toContain("data-u6-donor=\"true\"");
    expect(html).toContain("typing-indicator");
    expect(html).toContain("Alice is typing");
    expect(
      renderToStaticMarkup(createElement(TypingIndicatorSurface, { label: "  " })),
    ).toBe("");
  });
});
