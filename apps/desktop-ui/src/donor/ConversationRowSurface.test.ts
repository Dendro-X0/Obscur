import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ConversationRowSurface } from "./ConversationRowSurface";

describe("ConversationRowSurface", () => {
  it("renders donor row with unread and pin prefix", () => {
    const html = renderToStaticMarkup(
      createElement(ConversationRowSurface, {
        id: "c1",
        label: "Alice",
        preview: "hello",
        selected: true,
        onSelect: vi.fn(),
        unreadCount: 3,
        pinned: true,
        density: "compact",
        metaTime: "1m",
      }),
    );
    expect(html).toContain("data-u5-donor=\"true\"");
    expect(html).toContain("data-testid=\"conversation-row\"");
    expect(html).toContain("Pinned · Alice");
    expect(html).toContain("hello");
    expect(html).toContain(">3<");
  });
});
