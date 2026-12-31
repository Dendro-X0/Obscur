/**
 * U102 / #2252 — L-BATCH: starred-only-thread pack (5 slices · one tip).
 * Soft L3 invent not claimed · star sync Pass not claimed ·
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

describe("U102 starred-only-thread L-BATCH chrome", () => {
  it("pins design · five slices · starred wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u102-starred-only-thread-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U102");
    expect(design).toContain("formatStarredOnlyThreadPresentCueLabel");
    expect(design).toContain("formatStarredOnlyThreadLabelCueLabel");
    expect(design).toContain("formatStarredOnlyThreadShowAllCueLabel");
    expect(design).toContain("formatStarredOnlyThreadBusyCueLabel");
    expect(design).toContain("formatStarredOnlyThreadDisabledCueLabel");
    expect(design).toContain("#2253");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/star sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-starred-only-thread-present-cue-label.ts",
      "format-starred-only-thread-label-cue-label.ts",
      "format-starred-only-thread-show-all-cue-label.ts",
      "format-starred-only-thread-busy-cue-label.ts",
      "format-starred-only-thread-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["StarredOnlyThreadPresentCueView.tsx", "pt-starred-only-thread-present-cue"],
      ["StarredOnlyThreadLabelCueView.tsx", "pt-starred-only-thread-label-cue"],
      ["StarredOnlyThreadShowAllCueView.tsx", "pt-starred-only-thread-show-all-cue"],
      ["StarredOnlyThreadBusyCueView.tsx", "pt-starred-only-thread-busy-cue"],
      ["StarredOnlyThreadDisabledCueView.tsx", "pt-starred-only-thread-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "StarredOnlyThreadCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("StarredOnlyThreadPresentCueView");
    expect(host).toContain("StarredOnlyThreadLabelCueView");
    expect(host).toContain("StarredOnlyThreadShowAllCueView");
    expect(host).toContain("StarredOnlyThreadBusyCueView");
    expect(host).toContain("StarredOnlyThreadDisabledCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-starred-only-thread-present-cue");
    expect(css).toContain(".pt-starred-only-thread-label-cue");
    expect(css).toContain(".pt-starred-only-thread-show-all-cue");
    expect(css).toContain(".pt-starred-only-thread-busy-cue");
    expect(css).toContain(".pt-starred-only-thread-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
