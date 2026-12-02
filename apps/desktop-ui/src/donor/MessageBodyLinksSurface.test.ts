import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MessageBodyLinksSurface } from "./MessageBodyLinksSurface";

describe("MessageBodyLinksSurface", () => {
  it("renders donor body with link segment", () => {
    const html = renderToStaticMarkup(
      createElement(MessageBodyLinksSurface, {
        body: "see https://example.com now",
        outgoing: false,
      }),
    );
    expect(html).toContain("data-u11-donor=\"true\"");
    expect(html).toContain("data-testid=\"message-body-link\"");
    expect(html).toContain("href=\"https://example.com\"");
  });
});
