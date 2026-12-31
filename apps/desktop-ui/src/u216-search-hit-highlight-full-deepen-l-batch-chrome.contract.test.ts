/**
 * U216 / #2366 — L-BATCH: search-hit-highlight full deepen (5 hosts · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · search sync Pass not claimed ·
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

describe("U216 search-hit-highlight full deepen L-BATCH chrome", () => {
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
        "specs/backend/u216-search-hit-highlight-full-deepen-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U216");
    expect(design).toContain("formatSearchHitHighlightPresentPresentCueLabel");
    expect(design).toContain("formatSearchHitHighlightLabelPresentCueLabel");
    expect(design).toContain("formatSearchHitHighlightActivePresentCueLabel");
    expect(design).toContain("formatSearchHitHighlightVisiblePresentCueLabel");
    expect(design).toContain("formatSearchHitHighlightShownPresentCueLabel");
    expect(design).toContain("#2367");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/search sync Pass\s*\*\*Pass\*\*/);

    const firstPackPresent = readFileSync(
      join(REPO_ROOT, CHROME, "format-search-hit-highlight-present-cue-label.ts"),
      "utf8",
    );
    expect(firstPackPresent).toContain('return "Hit"');
    const firstPackActive = readFileSync(
      join(REPO_ROOT, CHROME, "format-search-hit-highlight-active-cue-label.ts"),
      "utf8",
    );
    expect(firstPackActive).toContain('return "Match"');

    const hosts = [
      ["Present", "present"],
      ["Label", "label"],
      ["Active", "active"],
      ["Visible", "visible"],
      ["Shown", "shown"],
    ] as const;
    const sliceKebabs = ["present", "label", "active", "visible", "shown"] as const;

    for (const [hostPascal, hostKebab] of hosts) {
      for (const slice of sliceKebabs) {
        const helper = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `format-search-hit-highlight-${hostKebab}-${slice}-cue-label.ts`,
          ),
          "utf8",
        );
        expect(helper).not.toContain("@/app/features");
        const slicePascal = slice[0]!.toUpperCase() + slice.slice(1);
        const view = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `SearchHitHighlight${hostPascal}${slicePascal}CueView.tsx`,
          ),
          "utf8",
        );
        expect(view).toContain(
          `pt-search-hit-highlight-${hostKebab}-${slice}-cue`,
        );
        expect(view).not.toContain("@/app/features");
      }
      const host = readFileSync(
        join(REPO_ROOT, CHROME, `SearchHitHighlight${hostPascal}CueView.tsx`),
        "utf8",
      );
      expect(host).toContain(`SearchHitHighlight${hostPascal}PresentCueView`);
      expect(host).toContain(`SearchHitHighlight${hostPascal}ShownCueView`);
      expect(host).not.toContain("@/app/features");
    }

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-search-hit-highlight-present-present-cue");
    expect(css).toContain(".pt-search-hit-highlight-label-present-cue");
    expect(css).toContain(".pt-search-hit-highlight-active-present-cue");
    expect(css).toContain(".pt-search-hit-highlight-active-active-cue");
    expect(css).toContain(".pt-search-hit-highlight-visible-present-cue");
    expect(css).toContain(".pt-search-hit-highlight-shown-present-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
