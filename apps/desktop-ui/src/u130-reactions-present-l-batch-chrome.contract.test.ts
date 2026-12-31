/**
 * U130 / #2280 — L-BATCH: reactions-present pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · reaction sync Pass not claimed ·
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

describe("U130 reactions-present L-BATCH chrome", () => {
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
        "specs/backend/u130-reactions-present-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U130");
    expect(design).toContain("formatReactionsPresentPresentCueLabel");
    expect(design).toContain("formatReactionsPresentLabelCueLabel");
    expect(design).toContain("formatReactionsPresentActiveCueLabel");
    expect(design).toContain("formatReactionsPresentVisibleCueLabel");
    expect(design).toContain("formatReactionsPresentShownCueLabel");
    expect(design).toContain("#2281");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/reaction sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-reactions-present-present-cue-label.ts",
      "format-reactions-present-label-cue-label.ts",
      "format-reactions-present-active-cue-label.ts",
      "format-reactions-present-visible-cue-label.ts",
      "format-reactions-present-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ReactionsPresentPresentCueView.tsx", "pt-reactions-present-present-cue"],
      ["ReactionsPresentLabelCueView.tsx", "pt-reactions-present-label-cue"],
      ["ReactionsPresentActiveCueView.tsx", "pt-reactions-present-active-cue"],
      ["ReactionsPresentVisibleCueView.tsx", "pt-reactions-present-visible-cue"],
      ["ReactionsPresentShownCueView.tsx", "pt-reactions-present-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ReactionsPresentCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ReactionsPresentPresentCueView");
    expect(host).toContain("ReactionsPresentLabelCueView");
    expect(host).toContain("ReactionsPresentActiveCueView");
    expect(host).toContain("ReactionsPresentVisibleCueView");
    expect(host).toContain("ReactionsPresentShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-reactions-present-present-cue");
    expect(css).toContain(".pt-reactions-present-label-cue");
    expect(css).toContain(".pt-reactions-present-active-cue");
    expect(css).toContain(".pt-reactions-present-visible-cue");
    expect(css).toContain(".pt-reactions-present-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
