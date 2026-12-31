/**
 * U133 / #2283 — L-BATCH: star-toggle-available pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · star sync Pass not claimed ·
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

describe("U133 star-toggle-available L-BATCH chrome", () => {
  it("pins design · five slices · cue wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u133-star-toggle-available-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U133");
    expect(design).toContain("formatStarToggleAvailablePresentCueLabel");
    expect(design).toContain("formatStarToggleAvailableLabelCueLabel");
    expect(design).toContain("formatStarToggleAvailableAvailableCueLabel");
    expect(design).toContain("formatStarToggleAvailableVisibleCueLabel");
    expect(design).toContain("formatStarToggleAvailableShownCueLabel");
    expect(design).toContain("#2284");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/star sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-star-toggle-available-present-cue-label.ts",
      "format-star-toggle-available-label-cue-label.ts",
      "format-star-toggle-available-available-cue-label.ts",
      "format-star-toggle-available-visible-cue-label.ts",
      "format-star-toggle-available-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "StarToggleAvailablePresentCueView.tsx",
        "pt-star-toggle-available-present-cue",
      ],
      [
        "StarToggleAvailableLabelCueView.tsx",
        "pt-star-toggle-available-label-cue",
      ],
      [
        "StarToggleAvailableAvailableCueView.tsx",
        "pt-star-toggle-available-available-cue",
      ],
      [
        "StarToggleAvailableVisibleCueView.tsx",
        "pt-star-toggle-available-visible-cue",
      ],
      [
        "StarToggleAvailableShownCueView.tsx",
        "pt-star-toggle-available-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "StarToggleAvailableCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("StarToggleAvailablePresentCueView");
    expect(host).toContain("StarToggleAvailableLabelCueView");
    expect(host).toContain("StarToggleAvailableAvailableCueView");
    expect(host).toContain("StarToggleAvailableVisibleCueView");
    expect(host).toContain("StarToggleAvailableShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-star-toggle-available-present-cue");
    expect(css).toContain(".pt-star-toggle-available-label-cue");
    expect(css).toContain(".pt-star-toggle-available-available-cue");
    expect(css).toContain(".pt-star-toggle-available-visible-cue");
    expect(css).toContain(".pt-star-toggle-available-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
