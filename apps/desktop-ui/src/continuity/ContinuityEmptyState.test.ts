import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ContinuityEmptyState } from "./ContinuityEmptyState";

describe("ContinuityEmptyState", () => {
  it("renders empty CTA without copy chrome", () => {
    const html = renderToStaticMarkup(
      createElement(ContinuityEmptyState, {
        onFocusExport: () => undefined,
        exportAvailable: true,
      }),
    );
    expect(html).toContain("data-testid=\"continuity-empty\"");
    expect(html).toContain("data-testid=\"continuity-empty-export-cta\"");
    expect(html).not.toContain("copy-copy");
  });
});
