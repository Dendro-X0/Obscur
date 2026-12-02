import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ComposerQuickEmojiSurface } from "./ComposerQuickEmojiSurface";

describe("ComposerQuickEmojiSurface", () => {
  it("renders donor emoji strip and hides when closed", () => {
    const html = renderToStaticMarkup(
      createElement(ComposerQuickEmojiSurface, {
        open: true,
        onSelect: () => undefined,
      }),
    );
    expect(html).toContain("data-u9-donor=\"true\"");
    expect(html).toContain("data-testid=\"composer-quick-emoji-strip\"");
    expect(html).toContain("data-testid=\"composer-quick-emoji\"");
    expect(
      renderToStaticMarkup(
        createElement(ComposerQuickEmojiSurface, {
          open: false,
          onSelect: () => undefined,
        }),
      ),
    ).toBe("");
  });
});
