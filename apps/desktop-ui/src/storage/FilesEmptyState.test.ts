import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { FilesEmptyState } from "./FilesEmptyState";

describe("FilesEmptyState (PD4)", () => {
  it("renders repository empty + Add files CTA", () => {
    const onPrimaryAction = vi.fn();
    const html = renderToStaticMarkup(
      createElement(FilesEmptyState, {
        variant: "repository",
        onPrimaryAction,
        primaryAvailable: true,
      }),
    );
    expect(html).toContain("quarantine-empty");
    expect(html).toContain("files-empty-cta");
    expect(html).toContain("Add files");
    expect(html).toContain("Soft L3 invent not claimed");
  });

  it("renders thread empty + Open Files CTA", () => {
    const html = renderToStaticMarkup(
      createElement(FilesEmptyState, {
        variant: "thread",
        onPrimaryAction: () => undefined,
        primaryAvailable: true,
      }),
    );
    expect(html).toContain("Open Files");
    expect(html).toContain("≠ AV invent");
  });
});
