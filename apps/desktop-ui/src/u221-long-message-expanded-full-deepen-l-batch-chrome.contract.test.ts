/**
 * U221 / #2371 — L-BATCH: long-message-expanded full deepen (5 hosts · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · settings sync invent not claimed ·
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

describe("U221 long-message-expanded full deepen L-BATCH chrome", () => {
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
        "specs/backend/u221-long-message-expanded-full-deepen-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U221");
    expect(design).toContain("formatLongMessageExpandedPresentPresentCueLabel");
    expect(design).toContain("formatLongMessageExpandedLabelPresentCueLabel");
    expect(design).toContain("formatLongMessageExpandedActivePresentCueLabel");
    expect(design).toContain("formatLongMessageExpandedVisiblePresentCueLabel");
    expect(design).toContain("formatLongMessageExpandedShownPresentCueLabel");
    expect(design).toContain("#2372");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/settings sync invent\s*\*\*Pass\*\*/);

    const firstPackPresent = readFileSync(
      join(
        REPO_ROOT,
        CHROME,
        "format-long-message-expanded-present-cue-label.ts",
      ),
      "utf8",
    );
    expect(firstPackPresent).toContain('return "Expanded"');
    const firstPackActive = readFileSync(
      join(
        REPO_ROOT,
        CHROME,
        "format-long-message-expanded-active-cue-label.ts",
      ),
      "utf8",
    );
    expect(firstPackActive).toContain('return "Open"');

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
            `format-long-message-expanded-${hostKebab}-${slice}-cue-label.ts`,
          ),
          "utf8",
        );
        expect(helper).not.toContain("@/app/features");
        const slicePascal = slice[0]!.toUpperCase() + slice.slice(1);
        const view = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `LongMessageExpanded${hostPascal}${slicePascal}CueView.tsx`,
          ),
          "utf8",
        );
        expect(view).toContain(
          `pt-long-message-expanded-${hostKebab}-${slice}-cue`,
        );
        expect(view).not.toContain("@/app/features");
      }
      const host = readFileSync(
        join(REPO_ROOT, CHROME, `LongMessageExpanded${hostPascal}CueView.tsx`),
        "utf8",
      );
      expect(host).toContain(`LongMessageExpanded${hostPascal}PresentCueView`);
      expect(host).toContain(`LongMessageExpanded${hostPascal}ShownCueView`);
      expect(host).not.toContain("@/app/features");
    }

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-long-message-expanded-present-present-cue");
    expect(css).toContain(".pt-long-message-expanded-label-present-cue");
    expect(css).toContain(".pt-long-message-expanded-active-present-cue");
    expect(css).toContain(".pt-long-message-expanded-active-active-cue");
    expect(css).toContain(".pt-long-message-expanded-visible-present-cue");
    expect(css).toContain(".pt-long-message-expanded-shown-present-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
