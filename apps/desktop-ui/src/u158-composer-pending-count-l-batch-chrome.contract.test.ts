/**
 * U158 / #2308 — L-BATCH: composer-pending-count pack (5 slices · one tip).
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

describe("U158 composer-pending-count L-BATCH chrome", () => {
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
        "specs/backend/u158-composer-pending-count-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U158");
    expect(design).toContain("formatComposerPendingCountPresentCueLabel");
    expect(design).toContain("formatComposerPendingCountLabelCueLabel");
    expect(design).toContain("formatComposerPendingCountActiveCueLabel");
    expect(design).toContain("formatComposerPendingCountVisibleCueLabel");
    expect(design).toContain("formatComposerPendingCountShownCueLabel");
    expect(design).toContain("#2309");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-pending-count-present-cue-label.ts",
      "format-composer-pending-count-label-cue-label.ts",
      "format-composer-pending-count-active-cue-label.ts",
      "format-composer-pending-count-visible-cue-label.ts",
      "format-composer-pending-count-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerPendingCountPresentCueView.tsx",
        "pt-composer-pending-count-present-cue",
      ],
      [
        "ComposerPendingCountLabelCueView.tsx",
        "pt-composer-pending-count-label-cue",
      ],
      [
        "ComposerPendingCountActiveCueView.tsx",
        "pt-composer-pending-count-active-cue",
      ],
      [
        "ComposerPendingCountVisibleCueView.tsx",
        "pt-composer-pending-count-visible-cue",
      ],
      [
        "ComposerPendingCountShownCueView.tsx",
        "pt-composer-pending-count-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerPendingCountCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerPendingCountPresentCueView");
    expect(host).toContain("ComposerPendingCountLabelCueView");
    expect(host).toContain("ComposerPendingCountActiveCueView");
    expect(host).toContain("ComposerPendingCountVisibleCueView");
    expect(host).toContain("ComposerPendingCountShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-pending-count-present-cue");
    expect(css).toContain(".pt-composer-pending-count-label-cue");
    expect(css).toContain(".pt-composer-pending-count-active-cue");
    expect(css).toContain(".pt-composer-pending-count-visible-cue");
    expect(css).toContain(".pt-composer-pending-count-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
