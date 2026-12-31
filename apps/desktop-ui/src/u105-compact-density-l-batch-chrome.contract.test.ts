/**
 * U105 / #2255 — L-BATCH: compact-density pack (5 slices · one tip).
 * Soft L3 invent not claimed · settings sync Pass not claimed ·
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

describe("U105 compact-density L-BATCH chrome", () => {
  it("pins design · five slices · density wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u105-compact-density-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U105");
    expect(design).toContain("formatCompactDensityPresentCueLabel");
    expect(design).toContain("formatCompactDensityLabelCueLabel");
    expect(design).toContain("formatCompactDensityDefaultCueLabel");
    expect(design).toContain("formatCompactDensityBusyCueLabel");
    expect(design).toContain("formatCompactDensityDisabledCueLabel");
    expect(design).toContain("#2256");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/settings sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-compact-density-present-cue-label.ts",
      "format-compact-density-label-cue-label.ts",
      "format-compact-density-default-cue-label.ts",
      "format-compact-density-busy-cue-label.ts",
      "format-compact-density-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["CompactDensityPresentCueView.tsx", "pt-compact-density-present-cue"],
      ["CompactDensityLabelCueView.tsx", "pt-compact-density-label-cue"],
      ["CompactDensityDefaultCueView.tsx", "pt-compact-density-default-cue"],
      ["CompactDensityBusyCueView.tsx", "pt-compact-density-busy-cue"],
      ["CompactDensityDisabledCueView.tsx", "pt-compact-density-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(join(REPO_ROOT, CHROME, "CompactDensityCueView.tsx"), "utf8");
    expect(host).toContain("CompactDensityPresentCueView");
    expect(host).toContain("CompactDensityLabelCueView");
    expect(host).toContain("CompactDensityDefaultCueView");
    expect(host).toContain("CompactDensityBusyCueView");
    expect(host).toContain("CompactDensityDisabledCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-compact-density-present-cue");
    expect(css).toContain(".pt-compact-density-label-cue");
    expect(css).toContain(".pt-compact-density-default-cue");
    expect(css).toContain(".pt-compact-density-busy-cue");
    expect(css).toContain(".pt-compact-density-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
