import { describe, expect, it } from "vitest";
import { NetworkSectionSummary } from "./NetworkSectionSummary";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

describe("NetworkSectionSummary (PD2)", () => {
  it("renders mode · counts · honesty", () => {
    const html = renderToStaticMarkup(
      createElement(NetworkSectionSummary, {
        mode: "basic",
        localRelayCount: 2,
        kernelRelayCount: 3,
      }),
    );
    expect(html).toContain("network-section-summary");
    expect(html).toContain("Basic · 2 local · 3 kernel");
    expect(html).toContain("≠ live mesh");
    expect(html).toContain("≠ Tor Verified");
  });

  it("marks kernel unread when ports absent", () => {
    const html = renderToStaticMarkup(
      createElement(NetworkSectionSummary, {
        mode: "advanced",
        localRelayCount: 0,
        kernelRelayCount: null,
      }),
    );
    expect(html).toContain("Advanced · 0 local · kernel unread");
  });
});
