/**
 * U188 / #2338 — L-BATCH: list-sort-mode full deepen (5 hosts · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · sort sync Pass not claimed ·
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

describe("U188 list-sort-mode full deepen L-BATCH chrome", () => {
  it("pins design · five hosts · cue wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u188-list-sort-mode-full-deepen-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U188");
    expect(design).toContain("formatListSortModePresentPresentCueLabel");
    expect(design).toContain("formatListSortModeLabelPresentCueLabel");
    expect(design).toContain("formatListSortModeNewestPresentCueLabel");
    expect(design).toContain("formatListSortModeBusyPresentCueLabel");
    expect(design).toContain("formatListSortModeDisabledPresentCueLabel");
    expect(design).toContain("#2339");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/sort sync Pass\s*\*\*Pass\*\*/);

    const hosts = [
      ["Present", "present"],
      ["Label", "label"],
      ["Newest", "newest"],
      ["Busy", "busy"],
      ["Disabled", "disabled"],
    ] as const;
    const sliceKebabs = ["present", "label", "active", "visible", "shown"] as const;

    for (const [hostPascal, hostKebab] of hosts) {
      for (const slice of sliceKebabs) {
        const helper = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `format-list-sort-mode-${hostKebab}-${slice}-cue-label.ts`,
          ),
          "utf8",
        );
        expect(helper).not.toContain("@/app/features");
        const slicePascal = slice[0]!.toUpperCase() + slice.slice(1);
        const view = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `ListSortMode${hostPascal}${slicePascal}CueView.tsx`,
          ),
          "utf8",
        );
        expect(view).toContain(`pt-list-sort-mode-${hostKebab}-${slice}-cue`);
        expect(view).not.toContain("@/app/features");
      }
      const host = readFileSync(
        join(REPO_ROOT, CHROME, `ListSortMode${hostPascal}CueView.tsx`),
        "utf8",
      );
      expect(host).toContain(`ListSortMode${hostPascal}PresentCueView`);
      expect(host).toContain(`ListSortMode${hostPascal}ShownCueView`);
      expect(host).not.toContain("@/app/features");
    }

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-list-sort-mode-present-present-cue");
    expect(css).toContain(".pt-list-sort-mode-label-present-cue");
    expect(css).toContain(".pt-list-sort-mode-newest-present-cue");
    expect(css).toContain(".pt-list-sort-mode-busy-present-cue");
    expect(css).toContain(".pt-list-sort-mode-disabled-present-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
