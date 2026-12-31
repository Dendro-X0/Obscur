import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ComposerOfflineEmojiPicker } from "./ComposerOfflineEmojiPicker";

describe("ComposerOfflineEmojiPicker", () => {
  it("renders offline pack chrome when open and hides when closed", () => {
    const html = renderToStaticMarkup(
      createElement(ComposerOfflineEmojiPicker, {
        open: true,
        onSelect: () => undefined,
      }),
    );
    expect(html).toContain("data-u9-donor=\"true\"");
    expect(html).toContain("data-testid=\"composer-offline-emoji-picker\"");
    expect(html).toContain("data-testid=\"composer-emoji-search\"");
    expect(html).toContain("data-testid=\"composer-emoji-pack-tab\"");
    expect(html).toContain("data-testid=\"composer-offline-emoji\"");
    expect(html).toContain("composer-offline-emoji-grid");
    expect(html).toContain("composer-offline-emoji-search-icon");
    expect(
      renderToStaticMarkup(
        createElement(ComposerOfflineEmojiPicker, {
          open: true,
          onSelect: () => undefined,
          onClose: () => undefined,
        }),
      ),
    ).toContain("data-testid=\"composer-emoji-strip-close\"");
    expect(
      renderToStaticMarkup(
        createElement(ComposerOfflineEmojiPicker, {
          open: false,
          onSelect: () => undefined,
        }),
      ),
    ).toBe("");
  });
});
