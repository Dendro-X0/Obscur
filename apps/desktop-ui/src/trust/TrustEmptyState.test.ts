import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { TrustEmptyState } from "./TrustEmptyState";

describe("TrustEmptyState", () => {
  it("renders people empty CTA and filter-empty", () => {
    const empty = renderToStaticMarkup(
      createElement(TrustEmptyState, {
        filterActive: false,
        onFocusAddPeer: () => undefined,
        addPeerAvailable: true,
      }),
    );
    expect(empty).toContain("data-testid=\"trust-edges-empty\"");
    expect(empty).toContain("data-testid=\"trust-empty-add-cta\"");
    expect(empty).toContain("Find people on Search");
    expect(empty).toContain("Find people");
    expect(empty).toContain("not a global name directory");
    expect(
      renderToStaticMarkup(
        createElement(TrustEmptyState, {
          filterActive: true,
          onFocusAddPeer: () => undefined,
          addPeerAvailable: true,
        }),
      ),
    ).toContain("data-testid=\"trust-edges-filter-empty\"");
  });

  it("Wave C · invitations empty mentions consent + fingerprint", () => {
    const invitations = renderToStaticMarkup(
      createElement(TrustEmptyState, {
        scope: "invitations",
        filterActive: false,
        onFocusAddPeer: () => undefined,
        addPeerAvailable: true,
      }),
    );
    expect(invitations).toContain("data-scope=\"invitations\"");
    expect(invitations).toContain("fingerprint");
    expect(invitations).toContain("Accept, Block, or Ignore");
    expect(invitations).toContain("trust-empty-add-cta");
  });

  it("GA8b · blocked empty has no add-peer CTA", () => {
    const blocked = renderToStaticMarkup(
      createElement(TrustEmptyState, {
        scope: "blocked",
        filterActive: false,
        onFocusAddPeer: () => undefined,
        addPeerAvailable: false,
      }),
    );
    expect(blocked).toContain("No blocked people");
    expect(blocked).toContain("data-scope=\"blocked\"");
    expect(blocked).not.toContain("trust-empty-add-cta");
    expect(
      renderToStaticMarkup(
        createElement(TrustEmptyState, {
          scope: "blocked",
          filterActive: true,
          onFocusAddPeer: () => undefined,
          addPeerAvailable: false,
        }),
      ),
    ).toContain("No blocked people match this filter.");
  });
});
