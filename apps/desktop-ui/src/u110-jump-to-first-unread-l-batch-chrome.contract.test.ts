/**
 * U110 / #2260 — L-BATCH: jump-to-first-unread pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · unread sync Pass not claimed ·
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

describe("U110 jump-to-first-unread L-BATCH chrome", () => {
  it("pins design · five slices · chip wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u110-jump-to-first-unread-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U110");
    expect(design).toContain("formatJumpToFirstUnreadPresentCueLabel");
    expect(design).toContain("formatJumpToFirstUnreadLabelCueLabel");
    expect(design).toContain("formatJumpToFirstUnreadJumpCueLabel");
    expect(design).toContain("formatJumpToFirstUnreadDisabledCueLabel");
    expect(design).toContain("formatJumpToFirstUnreadAvailableCueLabel");
    expect(design).toContain("#2261");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/unread sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-jump-to-first-unread-present-cue-label.ts",
      "format-jump-to-first-unread-label-cue-label.ts",
      "format-jump-to-first-unread-jump-cue-label.ts",
      "format-jump-to-first-unread-disabled-cue-label.ts",
      "format-jump-to-first-unread-available-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["JumpToFirstUnreadPresentCueView.tsx", "pt-jump-to-first-unread-present-cue"],
      ["JumpToFirstUnreadLabelCueView.tsx", "pt-jump-to-first-unread-label-cue"],
      ["JumpToFirstUnreadJumpCueView.tsx", "pt-jump-to-first-unread-jump-cue"],
      ["JumpToFirstUnreadDisabledCueView.tsx", "pt-jump-to-first-unread-disabled-cue"],
      [
        "JumpToFirstUnreadAvailableCueView.tsx",
        "pt-jump-to-first-unread-available-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "JumpToFirstUnreadChip.tsx"),
      "utf8",
    );
    expect(host).toContain("JumpToFirstUnreadPresentCueView");
    expect(host).toContain("JumpToFirstUnreadLabelCueView");
    expect(host).toContain("JumpToFirstUnreadJumpCueView");
    expect(host).toContain("JumpToFirstUnreadDisabledCueView");
    expect(host).toContain("JumpToFirstUnreadAvailableCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-jump-to-first-unread-present-cue");
    expect(css).toContain(".pt-jump-to-first-unread-label-cue");
    expect(css).toContain(".pt-jump-to-first-unread-jump-cue");
    expect(css).toContain(".pt-jump-to-first-unread-disabled-cue");
    expect(css).toContain(".pt-jump-to-first-unread-available-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
