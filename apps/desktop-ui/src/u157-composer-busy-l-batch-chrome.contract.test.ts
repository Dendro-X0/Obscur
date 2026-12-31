/**
 * U157 / #2307 — L-BATCH: composer-busy pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · delivered invent not claimed ·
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

describe("U157 composer-busy L-BATCH chrome", () => {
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
        "specs/backend/u157-composer-busy-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U157");
    expect(design).toContain("formatComposerBusyPresentCueLabel");
    expect(design).toContain("formatComposerBusyLabelCueLabel");
    expect(design).toContain("formatComposerBusyActiveCueLabel");
    expect(design).toContain("formatComposerBusyVisibleCueLabel");
    expect(design).toContain("formatComposerBusyShownCueLabel");
    expect(design).toContain("#2308");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delivered invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-busy-present-cue-label.ts",
      "format-composer-busy-label-cue-label.ts",
      "format-composer-busy-active-cue-label.ts",
      "format-composer-busy-visible-cue-label.ts",
      "format-composer-busy-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ComposerBusyPresentCueView.tsx", "pt-composer-busy-present-cue"],
      ["ComposerBusyLabelCueView.tsx", "pt-composer-busy-label-cue"],
      ["ComposerBusyActiveCueView.tsx", "pt-composer-busy-active-cue"],
      ["ComposerBusyVisibleCueView.tsx", "pt-composer-busy-visible-cue"],
      ["ComposerBusyShownCueView.tsx", "pt-composer-busy-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerBusyCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerBusyPresentCueView");
    expect(host).toContain("ComposerBusyLabelCueView");
    expect(host).toContain("ComposerBusyActiveCueView");
    expect(host).toContain("ComposerBusyVisibleCueView");
    expect(host).toContain("ComposerBusyShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-busy-present-cue");
    expect(css).toContain(".pt-composer-busy-label-cue");
    expect(css).toContain(".pt-composer-busy-active-cue");
    expect(css).toContain(".pt-composer-busy-visible-cue");
    expect(css).toContain(".pt-composer-busy-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
