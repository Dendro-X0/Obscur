/**
 * U108 / #2258 — L-BATCH: unread-divider pack (5 slices · one tip).
 * Soft L3 invent not claimed · unread sync Pass not claimed · Continuity invent not claimed ·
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

describe("U108 unread-divider L-BATCH chrome", () => {
  it("pins design · five slices · divider wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u108-unread-divider-l-batch-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U108");
    expect(design).toContain("formatUnreadDividerPresentCueLabel");
    expect(design).toContain("formatUnreadDividerLabelCueLabel");
    expect(design).toContain("formatUnreadDividerTargetCueLabel");
    expect(design).toContain("formatUnreadDividerStickyCueLabel");
    expect(design).toContain("formatUnreadDividerVisibleCueLabel");
    expect(design).toContain("#2259");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/unread sync\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-unread-divider-present-cue-label.ts",
      "format-unread-divider-label-cue-label.ts",
      "format-unread-divider-target-cue-label.ts",
      "format-unread-divider-sticky-cue-label.ts",
      "format-unread-divider-visible-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["UnreadDividerPresentCueView.tsx", "pt-unread-divider-present-cue"],
      ["UnreadDividerLabelCueView.tsx", "pt-unread-divider-label-cue"],
      ["UnreadDividerTargetCueView.tsx", "pt-unread-divider-target-cue"],
      ["UnreadDividerStickyCueView.tsx", "pt-unread-divider-sticky-cue"],
      ["UnreadDividerVisibleCueView.tsx", "pt-unread-divider-visible-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(join(REPO_ROOT, CHROME, "UnreadDividerView.tsx"), "utf8");
    expect(host).toContain("UnreadDividerPresentCueView");
    expect(host).toContain("UnreadDividerLabelCueView");
    expect(host).toContain("UnreadDividerTargetCueView");
    expect(host).toContain("UnreadDividerStickyCueView");
    expect(host).toContain("UnreadDividerVisibleCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-unread-divider-present-cue");
    expect(css).toContain(".pt-unread-divider-label-cue");
    expect(css).toContain(".pt-unread-divider-target-cue");
    expect(css).toContain(".pt-unread-divider-sticky-cue");
    expect(css).toContain(".pt-unread-divider-visible-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
