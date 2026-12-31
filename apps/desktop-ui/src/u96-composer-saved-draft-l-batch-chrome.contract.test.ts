/**
 * U96 / #2246 — L-BATCH: composer-saved-draft pack (5 slices · one tip).
 * Soft L3 invent not claimed · draft sync Pass not claimed ·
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

describe("U96 composer-saved-draft L-BATCH chrome", () => {
  it("pins design · five slices · draft wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u96-composer-saved-draft-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U96");
    expect(design).toContain("formatComposerSavedDraftPresentCueLabel");
    expect(design).toContain("formatComposerSavedDraftLabelCueLabel");
    expect(design).toContain("formatComposerSavedDraftClearCueLabel");
    expect(design).toContain("formatComposerSavedDraftBusyCueLabel");
    expect(design).toContain("formatComposerSavedDraftDisabledCueLabel");
    expect(design).toContain("#2247");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/draft sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-saved-draft-present-cue-label.ts",
      "format-composer-saved-draft-label-cue-label.ts",
      "format-composer-saved-draft-clear-cue-label.ts",
      "format-composer-saved-draft-busy-cue-label.ts",
      "format-composer-saved-draft-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ComposerSavedDraftPresentCueView.tsx", "pt-composer-saved-draft-present-cue"],
      ["ComposerSavedDraftLabelCueView.tsx", "pt-composer-saved-draft-label-cue"],
      ["ComposerSavedDraftClearCueView.tsx", "pt-composer-saved-draft-clear-cue"],
      ["ComposerSavedDraftBusyCueView.tsx", "pt-composer-saved-draft-busy-cue"],
      ["ComposerSavedDraftDisabledCueView.tsx", "pt-composer-saved-draft-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerSavedDraftCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerSavedDraftPresentCueView");
    expect(host).toContain("ComposerSavedDraftLabelCueView");
    expect(host).toContain("ComposerSavedDraftClearCueView");
    expect(host).toContain("ComposerSavedDraftBusyCueView");
    expect(host).toContain("ComposerSavedDraftDisabledCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-saved-draft-present-cue");
    expect(css).toContain(".pt-composer-saved-draft-label-cue");
    expect(css).toContain(".pt-composer-saved-draft-clear-cue");
    expect(css).toContain(".pt-composer-saved-draft-busy-cue");
    expect(css).toContain(".pt-composer-saved-draft-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
