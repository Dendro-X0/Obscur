import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { JumpToLatestSurface } from "./JumpToLatestSurface";

describe("JumpToLatestSurface", () => {
  it("renders donor jump chip", () => {
    const html = renderToStaticMarkup(
      createElement(JumpToLatestSurface, { onJump: () => undefined }),
    );
    expect(html).toContain("data-c1-donor=\"true\"");
    expect(html).toContain("data-testid=\"jump-to-latest-chip\"");
    expect(html).toContain("Latest");
  });
});
