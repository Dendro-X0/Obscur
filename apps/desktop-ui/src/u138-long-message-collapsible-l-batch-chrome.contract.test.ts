/**
 * U138 / #2288 — L-BATCH: long-message-collapsible pack (5 slices · one tip).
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

describe("U138 long-message-collapsible L-BATCH chrome", () => {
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
        "specs/backend/u138-long-message-collapsible-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U138");
    expect(design).toContain("formatLongMessageCollapsiblePresentCueLabel");
    expect(design).toContain("formatLongMessageCollapsibleLabelCueLabel");
    expect(design).toContain("formatLongMessageCollapsibleActiveCueLabel");
    expect(design).toContain("formatLongMessageCollapsibleVisibleCueLabel");
    expect(design).toContain("formatLongMessageCollapsibleShownCueLabel");
    expect(design).toContain("#2289");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/edit sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-long-message-collapsible-present-cue-label.ts",
      "format-long-message-collapsible-label-cue-label.ts",
      "format-long-message-collapsible-active-cue-label.ts",
      "format-long-message-collapsible-visible-cue-label.ts",
      "format-long-message-collapsible-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "LongMessageCollapsiblePresentCueView.tsx",
        "pt-long-message-collapsible-present-cue",
      ],
      [
        "LongMessageCollapsibleLabelCueView.tsx",
        "pt-long-message-collapsible-label-cue",
      ],
      [
        "LongMessageCollapsibleActiveCueView.tsx",
        "pt-long-message-collapsible-active-cue",
      ],
      [
        "LongMessageCollapsibleVisibleCueView.tsx",
        "pt-long-message-collapsible-visible-cue",
      ],
      [
        "LongMessageCollapsibleShownCueView.tsx",
        "pt-long-message-collapsible-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "LongMessageCollapsibleCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("LongMessageCollapsiblePresentCueView");
    expect(host).toContain("LongMessageCollapsibleLabelCueView");
    expect(host).toContain("LongMessageCollapsibleActiveCueView");
    expect(host).toContain("LongMessageCollapsibleVisibleCueView");
    expect(host).toContain("LongMessageCollapsibleShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-long-message-collapsible-present-cue");
    expect(css).toContain(".pt-long-message-collapsible-label-cue");
    expect(css).toContain(".pt-long-message-collapsible-active-cue");
    expect(css).toContain(".pt-long-message-collapsible-visible-cue");
    expect(css).toContain(".pt-long-message-collapsible-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
