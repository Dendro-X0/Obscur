/**
 * U111 / #2261 — L-BATCH: thread-day-separator pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · clock sync Pass not claimed ·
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

describe("U111 thread-day-separator L-BATCH chrome", () => {
  it("pins design · five slices · separator wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u111-thread-day-separator-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U111");
    expect(design).toContain("formatThreadDaySeparatorPresentCueLabel");
    expect(design).toContain("formatThreadDaySeparatorLabelCueLabel");
    expect(design).toContain("formatThreadDaySeparatorStickyCueLabel");
    expect(design).toContain("formatThreadDaySeparatorVisibleCueLabel");
    expect(design).toContain("formatThreadDaySeparatorDayCueLabel");
    expect(design).toContain("#2262");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/clock sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-thread-day-separator-present-cue-label.ts",
      "format-thread-day-separator-label-cue-label.ts",
      "format-thread-day-separator-sticky-cue-label.ts",
      "format-thread-day-separator-visible-cue-label.ts",
      "format-thread-day-separator-day-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ThreadDaySeparatorPresentCueView.tsx", "pt-thread-day-separator-present-cue"],
      ["ThreadDaySeparatorLabelCueView.tsx", "pt-thread-day-separator-label-cue"],
      ["ThreadDaySeparatorStickyCueView.tsx", "pt-thread-day-separator-sticky-cue"],
      ["ThreadDaySeparatorVisibleCueView.tsx", "pt-thread-day-separator-visible-cue"],
      ["ThreadDaySeparatorDayCueView.tsx", "pt-thread-day-separator-day-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ThreadDaySeparatorView.tsx"),
      "utf8",
    );
    expect(host).toContain("ThreadDaySeparatorPresentCueView");
    expect(host).toContain("ThreadDaySeparatorLabelCueView");
    expect(host).toContain("ThreadDaySeparatorStickyCueView");
    expect(host).toContain("ThreadDaySeparatorVisibleCueView");
    expect(host).toContain("ThreadDaySeparatorDayCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-day-separator-present-cue");
    expect(css).toContain(".pt-thread-day-separator-label-cue");
    expect(css).toContain(".pt-thread-day-separator-sticky-cue");
    expect(css).toContain(".pt-thread-day-separator-visible-cue");
    expect(css).toContain(".pt-thread-day-separator-day-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
