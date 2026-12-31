/**
 * U85 / #2235 — L-BATCH: composer pending-attachments pack (5 slices · one tip).
 * Soft L3 invent not claimed · media upload Pass not claimed ·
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

describe("U85 composer-pending-attachments L-BATCH chrome", () => {
  it("pins design · five slices · strip wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u85-composer-pending-attachments-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U85");
    expect(design).toContain("formatComposerPendingPresentCueLabel");
    expect(design).toContain("formatComposerPendingCountCueLabel");
    expect(design).toContain("formatComposerPendingAddMoreCueLabel");
    expect(design).toContain("formatComposerPendingFlushCueLabel");
    expect(design).toContain("formatComposerPendingBusyCueLabel");
    expect(design).toContain("#2236");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-pending-present-cue-label.ts",
      "format-composer-pending-count-cue-label.ts",
      "format-composer-pending-add-more-cue-label.ts",
      "format-composer-pending-flush-cue-label.ts",
      "format-composer-pending-busy-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ComposerPendingPresentCueView.tsx", "pt-composer-pending-present-cue"],
      ["ComposerPendingCountCueView.tsx", "pt-composer-pending-count-cue"],
      ["ComposerPendingAddMoreCueView.tsx", "pt-composer-pending-add-more-cue"],
      ["ComposerPendingFlushCueView.tsx", "pt-composer-pending-flush-cue"],
      ["ComposerPendingBusyCueView.tsx", "pt-composer-pending-busy-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const strip = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerPendingAttachmentsStrip.tsx"),
      "utf8",
    );
    expect(strip).toContain("ComposerPendingPresentCueView");
    expect(strip).toContain("ComposerPendingCountCueView");
    expect(strip).toContain("ComposerPendingAddMoreCueView");
    expect(strip).toContain("ComposerPendingFlushCueView");
    expect(strip).toContain("ComposerPendingBusyCueView");
    expect(strip).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-pending-present-cue");
    expect(css).toContain(".pt-composer-pending-count-cue");
    expect(css).toContain(".pt-composer-pending-add-more-cue");
    expect(css).toContain(".pt-composer-pending-flush-cue");
    expect(css).toContain(".pt-composer-pending-busy-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
