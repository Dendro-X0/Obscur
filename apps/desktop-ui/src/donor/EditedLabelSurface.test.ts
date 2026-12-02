import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EditedLabelSurface } from "./EditedLabelSurface";

describe("EditedLabelSurface", () => {
  it("renders donor edited label and hides blank", () => {
    const html = renderToStaticMarkup(
      createElement(EditedLabelSurface, { label: "Edited" }),
    );
    expect(html).toContain("data-u10-donor=\"true\"");
    expect(html).toContain("data-testid=\"edited-label\"");
    expect(html).toContain("Edited");
    expect(
      renderToStaticMarkup(createElement(EditedLabelSurface, { label: "  " })),
    ).toBe("");
  });
});
