/**
 * U109 / #2259 — L-BATCH: jump-to-latest pack (5 slices · one tip).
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

describe("U109 jump-to-latest L-BATCH chrome", () => {
  it("pins design · five slices · chip wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u109-jump-to-latest-l-batch-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U109");
    expect(design).toContain("formatJumpToLatestPresentCueLabel");
    expect(design).toContain("formatJumpToLatestLabelCueLabel");
    expect(design).toContain("formatJumpToLatestJumpCueLabel");
    expect(design).toContain("formatJumpToLatestDisabledCueLabel");
    expect(design).toContain("formatJumpToLatestAvailableCueLabel");
    expect(design).toContain("#2260");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/scroll sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-jump-to-latest-present-cue-label.ts",
      "format-jump-to-latest-label-cue-label.ts",
      "format-jump-to-latest-jump-cue-label.ts",
      "format-jump-to-latest-disabled-cue-label.ts",
      "format-jump-to-latest-available-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["JumpToLatestPresentCueView.tsx", "pt-jump-to-latest-present-cue"],
      ["JumpToLatestLabelCueView.tsx", "pt-jump-to-latest-label-cue"],
      ["JumpToLatestJumpCueView.tsx", "pt-jump-to-latest-jump-cue"],
      ["JumpToLatestDisabledCueView.tsx", "pt-jump-to-latest-disabled-cue"],
      ["JumpToLatestAvailableCueView.tsx", "pt-jump-to-latest-available-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(join(REPO_ROOT, CHROME, "JumpToLatestChip.tsx"), "utf8");
    expect(host).toContain("JumpToLatestPresentCueView");
    expect(host).toContain("JumpToLatestLabelCueView");
    expect(host).toContain("JumpToLatestJumpCueView");
    expect(host).toContain("JumpToLatestDisabledCueView");
    expect(host).toContain("JumpToLatestAvailableCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-jump-to-latest-present-cue");
    expect(css).toContain(".pt-jump-to-latest-label-cue");
    expect(css).toContain(".pt-jump-to-latest-jump-cue");
    expect(css).toContain(".pt-jump-to-latest-disabled-cue");
    expect(css).toContain(".pt-jump-to-latest-available-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
