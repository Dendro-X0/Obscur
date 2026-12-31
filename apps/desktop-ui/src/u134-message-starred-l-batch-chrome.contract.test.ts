/**
 * U134 / #2284 — L-BATCH: message-starred pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · star sync Pass not claimed ·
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

describe("U134 message-starred L-BATCH chrome", () => {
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
        "specs/backend/u134-message-starred-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U134");
    expect(design).toContain("formatMessageStarredPresentCueLabel");
    expect(design).toContain("formatMessageStarredLabelCueLabel");
    expect(design).toContain("formatMessageStarredActiveCueLabel");
    expect(design).toContain("formatMessageStarredVisibleCueLabel");
    expect(design).toContain("formatMessageStarredShownCueLabel");
    expect(design).toContain("#2285");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/star sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-message-starred-present-cue-label.ts",
      "format-message-starred-label-cue-label.ts",
      "format-message-starred-active-cue-label.ts",
      "format-message-starred-visible-cue-label.ts",
      "format-message-starred-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["MessageStarredPresentCueView.tsx", "pt-message-starred-present-cue"],
      ["MessageStarredLabelCueView.tsx", "pt-message-starred-label-cue"],
      ["MessageStarredActiveCueView.tsx", "pt-message-starred-active-cue"],
      ["MessageStarredVisibleCueView.tsx", "pt-message-starred-visible-cue"],
      ["MessageStarredShownCueView.tsx", "pt-message-starred-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "MessageStarredCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("MessageStarredPresentCueView");
    expect(host).toContain("MessageStarredLabelCueView");
    expect(host).toContain("MessageStarredActiveCueView");
    expect(host).toContain("MessageStarredVisibleCueView");
    expect(host).toContain("MessageStarredShownCueView");
    expect(host).toContain("onUnstar");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-starred-present-cue");
    expect(css).toContain(".pt-message-starred-label-cue");
    expect(css).toContain(".pt-message-starred-active-cue");
    expect(css).toContain(".pt-message-starred-visible-cue");
    expect(css).toContain(".pt-message-starred-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
