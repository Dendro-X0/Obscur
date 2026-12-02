import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { UnreadDividerSurface } from "./UnreadDividerSurface";

describe("UnreadDividerSurface", () => {
  it("renders donor unread divider", () => {
    const html = renderToStaticMarkup(
      createElement(UnreadDividerSurface, {
        label: "New messages",
        messageId: "m1",
        sticky: true,
      }),
    );
    expect(html).toContain("data-c2-donor=\"true\"");
    expect(html).toContain("data-testid=\"thread-unread-divider\"");
    expect(html).toContain("data-unread-message-id=\"m1\"");
    expect(html).toContain("New messages");
  });
});
