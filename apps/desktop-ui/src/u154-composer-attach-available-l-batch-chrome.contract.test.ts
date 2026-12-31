/**
 * U154 / #2304 — L-BATCH: composer-attach-available pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · media upload Pass not claimed ·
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

describe("U154 composer-attach-available L-BATCH chrome", () => {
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
        "specs/backend/u154-composer-attach-available-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U154");
    expect(design).toContain("formatComposerAttachAvailablePresentCueLabel");
    expect(design).toContain("formatComposerAttachAvailableLabelCueLabel");
    expect(design).toContain("formatComposerAttachAvailableActiveCueLabel");
    expect(design).toContain("formatComposerAttachAvailableVisibleCueLabel");
    expect(design).toContain("formatComposerAttachAvailableShownCueLabel");
    expect(design).toContain("#2305");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-attach-available-present-cue-label.ts",
      "format-composer-attach-available-label-cue-label.ts",
      "format-composer-attach-available-active-cue-label.ts",
      "format-composer-attach-available-visible-cue-label.ts",
      "format-composer-attach-available-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerAttachAvailablePresentCueView.tsx",
        "pt-composer-attach-available-present-cue",
      ],
      [
        "ComposerAttachAvailableLabelCueView.tsx",
        "pt-composer-attach-available-label-cue",
      ],
      [
        "ComposerAttachAvailableActiveCueView.tsx",
        "pt-composer-attach-available-active-cue",
      ],
      [
        "ComposerAttachAvailableVisibleCueView.tsx",
        "pt-composer-attach-available-visible-cue",
      ],
      [
        "ComposerAttachAvailableShownCueView.tsx",
        "pt-composer-attach-available-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerAttachAvailableCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerAttachAvailablePresentCueView");
    expect(host).toContain("ComposerAttachAvailableLabelCueView");
    expect(host).toContain("ComposerAttachAvailableActiveCueView");
    expect(host).toContain("ComposerAttachAvailableVisibleCueView");
    expect(host).toContain("ComposerAttachAvailableShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-attach-available-present-cue");
    expect(css).toContain(".pt-composer-attach-available-label-cue");
    expect(css).toContain(".pt-composer-attach-available-active-cue");
    expect(css).toContain(".pt-composer-attach-available-visible-cue");
    expect(css).toContain(".pt-composer-attach-available-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
