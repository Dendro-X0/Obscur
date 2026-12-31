/**
 * U192 / #2342 — L-BATCH: thread-day-separator full deepen (5 hosts · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · clock/scroll sync Pass not claimed ·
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

describe("U192 thread-day-separator full deepen L-BATCH chrome", () => {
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
        "specs/backend/u192-thread-day-separator-full-deepen-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U192");
    expect(design).toContain("formatThreadDaySeparatorPresentPresentCueLabel");
    expect(design).toContain("formatThreadDaySeparatorLabelPresentCueLabel");
    expect(design).toContain("formatThreadDaySeparatorStickyPresentCueLabel");
    expect(design).toContain("formatThreadDaySeparatorVisiblePresentCueLabel");
    expect(design).toContain("formatThreadDaySeparatorDayPresentCueLabel");
    expect(design).toContain("#2343");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/clock sync Pass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/scroll sync Pass\s*\*\*Pass\*\*/);

    const hosts = [
      ["Present", "present"],
      ["Label", "label"],
      ["Sticky", "sticky"],
      ["Visible", "visible"],
      ["Day", "day"],
    ] as const;
    const sliceKebabs = ["present", "label", "active", "visible", "shown"] as const;

    for (const [hostPascal, hostKebab] of hosts) {
      for (const slice of sliceKebabs) {
        const helper = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `format-thread-day-separator-${hostKebab}-${slice}-cue-label.ts`,
          ),
          "utf8",
        );
        expect(helper).not.toContain("@/app/features");
        const slicePascal = slice[0]!.toUpperCase() + slice.slice(1);
        const view = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `ThreadDaySeparator${hostPascal}${slicePascal}CueView.tsx`,
          ),
          "utf8",
        );
        expect(view).toContain(
          `pt-thread-day-separator-${hostKebab}-${slice}-cue`,
        );
        expect(view).not.toContain("@/app/features");
      }
      const host = readFileSync(
        join(REPO_ROOT, CHROME, `ThreadDaySeparator${hostPascal}CueView.tsx`),
        "utf8",
      );
      expect(host).toContain(`ThreadDaySeparator${hostPascal}PresentCueView`);
      expect(host).toContain(`ThreadDaySeparator${hostPascal}ShownCueView`);
      expect(host).not.toContain("@/app/features");
    }

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-day-separator-present-present-cue");
    expect(css).toContain(".pt-thread-day-separator-label-present-cue");
    expect(css).toContain(".pt-thread-day-separator-sticky-present-cue");
    expect(css).toContain(".pt-thread-day-separator-visible-present-cue");
    expect(css).toContain(".pt-thread-day-separator-day-present-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
