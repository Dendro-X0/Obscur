/**
 * U112 / #2262 — L-BATCH: edited-label pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · edit sync Pass not claimed ·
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

describe("U112 edited-label L-BATCH chrome", () => {
  it("pins design · five slices · label wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u112-edited-label-l-batch-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U112");
    expect(design).toContain("formatEditedLabelPresentCueLabel");
    expect(design).toContain("formatEditedLabelLabelCueLabel");
    expect(design).toContain("formatEditedLabelEditedCueLabel");
    expect(design).toContain("formatEditedLabelVisibleCueLabel");
    expect(design).toContain("formatEditedLabelShownCueLabel");
    expect(design).toContain("#2263");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/edit sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-edited-label-present-cue-label.ts",
      "format-edited-label-label-cue-label.ts",
      "format-edited-label-edited-cue-label.ts",
      "format-edited-label-visible-cue-label.ts",
      "format-edited-label-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["EditedLabelPresentCueView.tsx", "pt-edited-label-present-cue"],
      ["EditedLabelLabelCueView.tsx", "pt-edited-label-label-cue"],
      ["EditedLabelEditedCueView.tsx", "pt-edited-label-edited-cue"],
      ["EditedLabelVisibleCueView.tsx", "pt-edited-label-visible-cue"],
      ["EditedLabelShownCueView.tsx", "pt-edited-label-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(join(REPO_ROOT, CHROME, "EditedLabelView.tsx"), "utf8");
    expect(host).toContain("EditedLabelPresentCueView");
    expect(host).toContain("EditedLabelLabelCueView");
    expect(host).toContain("EditedLabelEditedCueView");
    expect(host).toContain("EditedLabelVisibleCueView");
    expect(host).toContain("EditedLabelShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-edited-label-present-cue");
    expect(css).toContain(".pt-edited-label-label-cue");
    expect(css).toContain(".pt-edited-label-edited-cue");
    expect(css).toContain(".pt-edited-label-visible-cue");
    expect(css).toContain(".pt-edited-label-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
