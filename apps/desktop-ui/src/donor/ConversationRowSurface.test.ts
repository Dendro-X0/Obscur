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
    expect(html).toContain("rounded-xl border");
    expect(html).not.toContain("border-primary");
  });

  it("renders presence status + viewed activity crumb", () => {
    const html = renderToStaticMarkup(
      createElement(ConversationRowSurface, {
        id: "c2",
        label: "Bob",
        preview: "hi",
        selected: false,
        onSelect: vi.fn(),
        presenceTone: "away",
        presenceDetail: "Viewed 1h ago",
      }),
    );
    expect(html).toContain("data-testid=\"conversation-row-presence-status\"");
    expect(html).toContain("AWAY");
    expect(html).toContain("data-testid=\"conversation-row-presence-detail\"");
    expect(html).toContain("Viewed 1h ago");
  });
});
