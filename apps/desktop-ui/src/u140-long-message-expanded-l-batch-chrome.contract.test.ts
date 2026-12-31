/**
 * U140 / #2290 — L-BATCH: long-message-expanded pack (5 slices · one tip).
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

describe("U140 long-message-expanded L-BATCH chrome", () => {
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
        "specs/backend/u140-long-message-expanded-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U140");
    expect(design).toContain("formatLongMessageExpandedPresentCueLabel");
    expect(design).toContain("formatLongMessageExpandedLabelCueLabel");
    expect(design).toContain("formatLongMessageExpandedActiveCueLabel");
    expect(design).toContain("formatLongMessageExpandedVisibleCueLabel");
    expect(design).toContain("formatLongMessageExpandedShownCueLabel");
    expect(design).toContain("#2291");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/edit sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-long-message-expanded-present-cue-label.ts",
      "format-long-message-expanded-label-cue-label.ts",
      "format-long-message-expanded-active-cue-label.ts",
      "format-long-message-expanded-visible-cue-label.ts",
      "format-long-message-expanded-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "LongMessageExpandedPresentCueView.tsx",
        "pt-long-message-expanded-present-cue",
      ],
      [
        "LongMessageExpandedLabelCueView.tsx",
        "pt-long-message-expanded-label-cue",
      ],
      [
        "LongMessageExpandedActiveCueView.tsx",
        "pt-long-message-expanded-active-cue",
      ],
      [
        "LongMessageExpandedVisibleCueView.tsx",
        "pt-long-message-expanded-visible-cue",
      ],
      [
        "LongMessageExpandedShownCueView.tsx",
        "pt-long-message-expanded-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "LongMessageExpandedCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("LongMessageExpandedPresentCueView");
    expect(host).toContain("LongMessageExpandedLabelCueView");
    expect(host).toContain("LongMessageExpandedActiveCueView");
    expect(host).toContain("LongMessageExpandedVisibleCueView");
    expect(host).toContain("LongMessageExpandedShownCueView");
    expect(host).toContain("onCollapse");
    expect(host).toContain("Collapse");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-long-message-expanded-present-cue");
    expect(css).toContain(".pt-long-message-expanded-label-cue");
    expect(css).toContain(".pt-long-message-expanded-active-cue");
    expect(css).toContain(".pt-long-message-expanded-visible-cue");
    expect(css).toContain(".pt-long-message-expanded-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
