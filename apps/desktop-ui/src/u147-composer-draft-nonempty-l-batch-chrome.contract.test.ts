/**
 * U147 / #2297 — L-BATCH: composer-draft-nonempty pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · draft sync Pass not claimed ·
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

describe("U147 composer-draft-nonempty L-BATCH chrome", () => {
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
        "specs/backend/u147-composer-draft-nonempty-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U147");
    expect(design).toContain("formatComposerDraftNonemptyPresentCueLabel");
    expect(design).toContain("formatComposerDraftNonemptyLabelCueLabel");
    expect(design).toContain("formatComposerDraftNonemptyActiveCueLabel");
    expect(design).toContain("formatComposerDraftNonemptyVisibleCueLabel");
    expect(design).toContain("formatComposerDraftNonemptyShownCueLabel");
    expect(design).toContain("#2298");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/draft sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-draft-nonempty-present-cue-label.ts",
      "format-composer-draft-nonempty-label-cue-label.ts",
      "format-composer-draft-nonempty-active-cue-label.ts",
      "format-composer-draft-nonempty-visible-cue-label.ts",
      "format-composer-draft-nonempty-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerDraftNonemptyPresentCueView.tsx",
        "pt-composer-draft-nonempty-present-cue",
      ],
      [
        "ComposerDraftNonemptyLabelCueView.tsx",
        "pt-composer-draft-nonempty-label-cue",
      ],
      [
        "ComposerDraftNonemptyActiveCueView.tsx",
        "pt-composer-draft-nonempty-active-cue",
      ],
      [
        "ComposerDraftNonemptyVisibleCueView.tsx",
        "pt-composer-draft-nonempty-visible-cue",
      ],
      [
        "ComposerDraftNonemptyShownCueView.tsx",
        "pt-composer-draft-nonempty-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerDraftNonemptyCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerDraftNonemptyPresentCueView");
    expect(host).toContain("ComposerDraftNonemptyLabelCueView");
    expect(host).toContain("ComposerDraftNonemptyActiveCueView");
    expect(host).toContain("ComposerDraftNonemptyVisibleCueView");
    expect(host).toContain("ComposerDraftNonemptyShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-draft-nonempty-present-cue");
    expect(css).toContain(".pt-composer-draft-nonempty-label-cue");
    expect(css).toContain(".pt-composer-draft-nonempty-active-cue");
    expect(css).toContain(".pt-composer-draft-nonempty-visible-cue");
    expect(css).toContain(".pt-composer-draft-nonempty-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
