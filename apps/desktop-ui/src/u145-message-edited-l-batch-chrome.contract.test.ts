/**
 * U145 / #2295 — L-BATCH: message-edited pack (5 slices · one tip).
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

describe("U145 message-edited L-BATCH chrome", () => {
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
        "specs/backend/u145-message-edited-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U145");
    expect(design).toContain("formatMessageEditedPresentCueLabel");
    expect(design).toContain("formatMessageEditedLabelCueLabel");
    expect(design).toContain("formatMessageEditedActiveCueLabel");
    expect(design).toContain("formatMessageEditedVisibleCueLabel");
    expect(design).toContain("formatMessageEditedShownCueLabel");
    expect(design).toContain("#2296");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/edit sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-message-edited-present-cue-label.ts",
      "format-message-edited-label-cue-label.ts",
      "format-message-edited-active-cue-label.ts",
      "format-message-edited-visible-cue-label.ts",
      "format-message-edited-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["MessageEditedPresentCueView.tsx", "pt-message-edited-present-cue"],
      ["MessageEditedLabelCueView.tsx", "pt-message-edited-label-cue"],
      ["MessageEditedActiveCueView.tsx", "pt-message-edited-active-cue"],
      ["MessageEditedVisibleCueView.tsx", "pt-message-edited-visible-cue"],
      ["MessageEditedShownCueView.tsx", "pt-message-edited-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "MessageEditedCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("MessageEditedPresentCueView");
    expect(host).toContain("MessageEditedLabelCueView");
    expect(host).toContain("MessageEditedActiveCueView");
    expect(host).toContain("MessageEditedVisibleCueView");
    expect(host).toContain("MessageEditedShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-edited-present-cue");
    expect(css).toContain(".pt-message-edited-label-cue");
    expect(css).toContain(".pt-message-edited-active-cue");
    expect(css).toContain(".pt-message-edited-visible-cue");
    expect(css).toContain(".pt-message-edited-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
