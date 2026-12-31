/**
 * U190 / #2340 — L-BATCH: jump-to-latest full deepen (5 hosts · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · scroll sync Pass not claimed ·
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

describe("U190 jump-to-latest full deepen L-BATCH chrome", () => {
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
        "specs/backend/u190-jump-to-latest-full-deepen-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U190");
    expect(design).toContain("formatJumpToLatestPresentPresentCueLabel");
    expect(design).toContain("formatJumpToLatestLabelPresentCueLabel");
    expect(design).toContain("formatJumpToLatestJumpPresentCueLabel");
    expect(design).toContain("formatJumpToLatestDisabledPresentCueLabel");
    expect(design).toContain("formatJumpToLatestAvailablePresentCueLabel");
    expect(design).toContain("#2341");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/scroll sync Pass\s*\*\*Pass\*\*/);

    const hosts = [
      ["Present", "present"],
      ["Label", "label"],
      ["Jump", "jump"],
      ["Disabled", "disabled"],
      ["Available", "available"],
    ] as const;
    const sliceKebabs = ["present", "label", "active", "visible", "shown"] as const;

    for (const [hostPascal, hostKebab] of hosts) {
      for (const slice of sliceKebabs) {
        const helper = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `format-jump-to-latest-${hostKebab}-${slice}-cue-label.ts`,
          ),
          "utf8",
        );
        expect(helper).not.toContain("@/app/features");
        const slicePascal = slice[0]!.toUpperCase() + slice.slice(1);
        const view = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `JumpToLatest${hostPascal}${slicePascal}CueView.tsx`,
          ),
          "utf8",
        );
        expect(view).toContain(`pt-jump-to-latest-${hostKebab}-${slice}-cue`);
        expect(view).not.toContain("@/app/features");
      }
      const host = readFileSync(
        join(REPO_ROOT, CHROME, `JumpToLatest${hostPascal}CueView.tsx`),
        "utf8",
      );
      expect(host).toContain(`JumpToLatest${hostPascal}PresentCueView`);
      expect(host).toContain(`JumpToLatest${hostPascal}ShownCueView`);
      expect(host).not.toContain("@/app/features");
    }

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-jump-to-latest-present-present-cue");
    expect(css).toContain(".pt-jump-to-latest-label-present-cue");
    expect(css).toContain(".pt-jump-to-latest-jump-present-cue");
    expect(css).toContain(".pt-jump-to-latest-disabled-present-cue");
    expect(css).toContain(".pt-jump-to-latest-available-present-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
