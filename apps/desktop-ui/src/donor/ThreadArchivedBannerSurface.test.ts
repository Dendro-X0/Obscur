import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ThreadArchivedBannerSurface } from "./ThreadArchivedBannerSurface";

describe("ThreadArchivedBannerSurface", () => {
  it("renders donor archived banner and hides blank", () => {
    const html = renderToStaticMarkup(
      createElement(ThreadArchivedBannerSurface, {
        label: "Archived",
        onUnarchive: () => undefined,
      }),
    );
    expect(html).toContain("data-u12-donor=\"true\"");
    expect(html).toContain("data-testid=\"thread-archived-banner\"");
    expect(html).toContain("Unarchive");
    expect(
      renderToStaticMarkup(
        createElement(ThreadArchivedBannerSurface, { label: "  " }),
      ),
    ).toBe("");
  });
});
