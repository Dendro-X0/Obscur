import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { ThreadChromeSeparatorView } from "./ThreadChromeSeparatorView";

describe("ThreadChromeSeparatorView", () => {
  it("renders day and unread separators with donor markers", () => {
    const day = renderToStaticMarkup(
      createElement(ThreadChromeSeparatorView, {
        kind: "day",
        label: "Today",
        sticky: true,
      }),
    );
    expect(day).toContain("data-u4-donor=\"true\"");
    expect(day).toContain("data-separator-kind=\"day\"");
    expect(day).toContain("thread-day-separator");
    expect(day).toContain("Today");

    const unread = renderToStaticMarkup(
      createElement(ThreadChromeSeparatorView, {
        kind: "unread",
        label: "New messages",
        messageId: "m1",
        sticky: true,
      }),
    );
    expect(unread).toContain("data-separator-kind=\"unread\"");
    expect(unread).toContain("thread-unread-divider");
    expect(unread).toContain("data-unread-message-id=\"m1\"");
  });

  it("returns null for blank label", () => {
    const html = renderToStaticMarkup(
      createElement(ThreadChromeSeparatorView, { kind: "day", label: "   " }),
    );
    expect(html).toBe("");
  });
});
