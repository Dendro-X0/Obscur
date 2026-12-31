import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GroupsSummaryStrip } from "./GroupsSummaryStrip";

describe("GroupsSummaryStrip (PD3 / HFR34)", () => {
  it("renders singular room count + honesty", () => {
    const html = renderToStaticMarkup(
      createElement(GroupsSummaryStrip, { roomCount: 1 }),
    );
    expect(html).toContain("1 room on this device");
    expect(html).toContain("Private rooms you create stay on this device.");
    expect(html).toContain('data-lab-soak-panel="true"');
    expect(html).toContain("Soft L3 invent not claimed");
    expect(html).toContain("multiparty sync Pass not claimed");
  });

  it("renders showing count when filter active", () => {
    const html = renderToStaticMarkup(
      createElement(GroupsSummaryStrip, {
        roomCount: 3,
        showingCount: 1,
        filterActive: true,
      }),
    );
    expect(html).toContain("3 rooms on this device · showing 1");
  });
});
