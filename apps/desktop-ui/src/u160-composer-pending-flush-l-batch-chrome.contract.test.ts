/**
 * U160 / #2310 — L-BATCH: composer-pending-flush pack (5 slices · one tip).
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

describe("U160 composer-pending-flush L-BATCH chrome", () => {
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
        "specs/backend/u160-composer-pending-flush-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U160");
    expect(design).toContain("formatComposerPendingFlushPresentCueLabel");
    expect(design).toContain("formatComposerPendingFlushLabelCueLabel");
    expect(design).toContain("formatComposerPendingFlushActiveCueLabel");
    expect(design).toContain("formatComposerPendingFlushVisibleCueLabel");
    expect(design).toContain("formatComposerPendingFlushShownCueLabel");
    expect(design).toContain("#2311");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-pending-flush-present-cue-label.ts",
      "format-composer-pending-flush-label-cue-label.ts",
      "format-composer-pending-flush-active-cue-label.ts",
      "format-composer-pending-flush-visible-cue-label.ts",
      "format-composer-pending-flush-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerPendingFlushPresentCueView.tsx",
        "pt-composer-pending-flush-present-cue",
      ],
      [
        "ComposerPendingFlushLabelCueView.tsx",
        "pt-composer-pending-flush-label-cue",
      ],
      [
        "ComposerPendingFlushActiveCueView.tsx",
        "pt-composer-pending-flush-active-cue",
      ],
      [
        "ComposerPendingFlushVisibleCueView.tsx",
        "pt-composer-pending-flush-visible-cue",
      ],
      [
        "ComposerPendingFlushShownCueView.tsx",
        "pt-composer-pending-flush-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerPendingFlushCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerPendingFlushPresentCueView");
    expect(host).toContain("ComposerPendingFlushLabelCueView");
    expect(host).toContain("ComposerPendingFlushActiveCueView");
    expect(host).toContain("ComposerPendingFlushVisibleCueView");
    expect(host).toContain("ComposerPendingFlushShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-pending-flush-present-cue");
    expect(css).toContain(".pt-composer-pending-flush-label-cue");
    expect(css).toContain(".pt-composer-pending-flush-active-cue");
    expect(css).toContain(".pt-composer-pending-flush-visible-cue");
    expect(css).toContain(".pt-composer-pending-flush-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
