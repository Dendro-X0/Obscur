/**
 * U103 / #2253 — L-BATCH: show-archived-list pack (5 slices · one tip).
 * Soft L3 invent not claimed · archive sync Pass not claimed ·
 * Tor Verified not claimed · MainShell not claimed · MessageBubble single-cue tips closed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const CHROME = "apps/desktop-ui/src/private-trust/chrome";

describe("U103 show-archived-list L-BATCH chrome", () => {
  it("pins design · five slices · archived wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u103-show-archived-list-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U103");
    expect(design).toContain("formatShowArchivedListPresentCueLabel");
    expect(design).toContain("formatShowArchivedListLabelCueLabel");
    expect(design).toContain("formatShowArchivedListHideCueLabel");
    expect(design).toContain("formatShowArchivedListBusyCueLabel");
    expect(design).toContain("formatShowArchivedListDisabledCueLabel");
    expect(design).toContain("#2254");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/archive sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-show-archived-list-present-cue-label.ts",
      "format-show-archived-list-label-cue-label.ts",
      "format-show-archived-list-hide-cue-label.ts",
      "format-show-archived-list-busy-cue-label.ts",
      "format-show-archived-list-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ShowArchivedListPresentCueView.tsx", "pt-show-archived-list-present-cue"],
      ["ShowArchivedListLabelCueView.tsx", "pt-show-archived-list-label-cue"],
      ["ShowArchivedListHideCueView.tsx", "pt-show-archived-list-hide-cue"],
      ["ShowArchivedListBusyCueView.tsx", "pt-show-archived-list-busy-cue"],
      ["ShowArchivedListDisabledCueView.tsx", "pt-show-archived-list-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ShowArchivedListCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ShowArchivedListPresentCueView");
    expect(host).toContain("ShowArchivedListLabelCueView");
    expect(host).toContain("ShowArchivedListHideCueView");
    expect(host).toContain("ShowArchivedListBusyCueView");
    expect(host).toContain("ShowArchivedListDisabledCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-show-archived-list-present-cue");
    expect(css).toContain(".pt-show-archived-list-label-cue");
    expect(css).toContain(".pt-show-archived-list-hide-cue");
    expect(css).toContain(".pt-show-archived-list-busy-cue");
    expect(css).toContain(".pt-show-archived-list-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
