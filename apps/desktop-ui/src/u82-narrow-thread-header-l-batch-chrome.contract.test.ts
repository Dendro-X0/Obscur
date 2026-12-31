/**
 * U82 / #2232 — L-BATCH: narrow-thread-header pack (5 slices · one tip).
 * Soft L3 invent not claimed · presence sync Pass not claimed ·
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

describe("U82 narrow-thread-header L-BATCH chrome", () => {
  it("pins design · five slices · header wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u82-narrow-thread-header-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U82");
    expect(design).toContain("formatNarrowThreadBackCueLabel");
    expect(design).toContain("formatNarrowThreadTitleCueLabel");
    expect(design).toContain("formatNarrowThreadSubtitleCueLabel");
    expect(design).toContain("formatNarrowThreadPresenceCueLabel");
    expect(design).toContain("formatNarrowThreadActionsCueLabel");
    expect(design).toContain("#2233");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/presence sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-narrow-thread-back-cue-label.ts",
      "format-narrow-thread-title-cue-label.ts",
      "format-narrow-thread-subtitle-cue-label.ts",
      "format-narrow-thread-presence-cue-label.ts",
      "format-narrow-thread-actions-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["NarrowThreadBackCueView.tsx", "pt-narrow-thread-back-cue"],
      ["NarrowThreadTitleCueView.tsx", "pt-narrow-thread-title-cue"],
      ["NarrowThreadSubtitleCueView.tsx", "pt-narrow-thread-subtitle-cue"],
      ["NarrowThreadPresenceCueView.tsx", "pt-narrow-thread-presence-cue"],
      ["NarrowThreadActionsCueView.tsx", "pt-narrow-thread-actions-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const header = readFileSync(join(REPO_ROOT, CHROME, "NarrowThreadHeader.tsx"), "utf8");
    expect(header).toContain("NarrowThreadBackCueView");
    expect(header).toContain("NarrowThreadTitleCueView");
    expect(header).toContain("NarrowThreadSubtitleCueView");
    expect(header).toContain("NarrowThreadPresenceCueView");
    expect(header).toContain("NarrowThreadActionsCueView");
    expect(header).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-narrow-thread-back-cue");
    expect(css).toContain(".pt-narrow-thread-title-cue");
    expect(css).toContain(".pt-narrow-thread-subtitle-cue");
    expect(css).toContain(".pt-narrow-thread-presence-cue");
    expect(css).toContain(".pt-narrow-thread-actions-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
