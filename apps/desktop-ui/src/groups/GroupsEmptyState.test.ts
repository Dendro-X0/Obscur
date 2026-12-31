import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { GroupsEmptyState } from "./GroupsEmptyState";

describe("GroupsEmptyState (PD3)", () => {
  it("renders empty CTA when no filter", () => {
    const onFocusCreate = vi.fn();
    const html = renderToStaticMarkup(
      createElement(GroupsEmptyState, {
        filterActive: false,
        createAvailable: true,
        onFocusCreate,
      }),
    );
    expect(html).toContain("groups-joined-empty");
    expect(html).toContain("groups-empty-create-cta");
    expect(html).toContain("Soft L3 invent not claimed");
  });

  it("renders filter empty without CTA", () => {
    const html = renderToStaticMarkup(
      createElement(GroupsEmptyState, {
        filterActive: true,
        createAvailable: true,
        onFocusCreate: () => undefined,
      }),
    );
    expect(html).toContain("groups-joined-filter-empty");
    expect(html).not.toContain("groups-empty-create-cta");
  });
});
