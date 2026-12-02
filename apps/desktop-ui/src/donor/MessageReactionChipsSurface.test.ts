import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MessageReactionChipsSurface } from "./MessageReactionChipsSurface";

describe("MessageReactionChipsSurface", () => {
  it("renders donor chips and hides empty", () => {
    const html = renderToStaticMarkup(
      createElement(MessageReactionChipsSurface, {
        reactions: { "\u{1F44D}": 2 },
        outgoing: false,
      }),
    );
    expect(html).toContain("data-u8-donor=\"true\"");
    expect(html).toContain("data-testid=\"message-reaction-chips\"");
    expect(html).toContain("data-emoji=\"\u{1F44D}\"");
    expect(html).toContain(">2<");
    expect(
      renderToStaticMarkup(
        createElement(MessageReactionChipsSurface, { reactions: null }),
      ),
    ).toBe("");
  });
});
