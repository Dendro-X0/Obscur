import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PresenceLabelSurface } from "./PresenceLabelSurface";

describe("PresenceLabelSurface", () => {
  it("renders donor presence label and hides blank", () => {
    const html = renderToStaticMarkup(
      createElement(PresenceLabelSurface, { label: "Online", tone: "online" }),
    );
    expect(html).toContain("data-u7-donor=\"true\"");
    expect(html).toContain("data-tone=\"online\"");
    expect(html).toContain("Online");
    expect(
      renderToStaticMarkup(createElement(PresenceLabelSurface, { label: "  " })),
    ).toBe("");
  });
});
