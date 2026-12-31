/**
 * U86 / #2236 — L-BATCH: thread-pinned-banner pack (5 slices · one tip).
 * Soft L3 invent not claimed · pin sync Pass not claimed ·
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

describe("U86 thread-pinned-banner L-BATCH chrome", () => {
  it("pins design · five slices · banner wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u86-thread-pinned-banner-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U86");
    expect(design).toContain("formatThreadPinnedPresentCueLabel");
    expect(design).toContain("formatThreadPinnedLabelCueLabel");
    expect(design).toContain("formatThreadPinnedUnpinCueLabel");
    expect(design).toContain("formatThreadPinnedBusyCueLabel");
    expect(design).toContain("formatThreadPinnedBannerCueLabel");
    expect(design).toContain("#2237");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/pin sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-thread-pinned-present-cue-label.ts",
      "format-thread-pinned-label-cue-label.ts",
      "format-thread-pinned-unpin-cue-label.ts",
      "format-thread-pinned-busy-cue-label.ts",
      "format-thread-pinned-banner-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ThreadPinnedPresentCueView.tsx", "pt-thread-pinned-present-cue"],
      ["ThreadPinnedLabelCueView.tsx", "pt-thread-pinned-label-cue"],
      ["ThreadPinnedUnpinCueView.tsx", "pt-thread-pinned-unpin-cue"],
      ["ThreadPinnedBusyCueView.tsx", "pt-thread-pinned-busy-cue"],
      ["ThreadPinnedBannerCueView.tsx", "pt-thread-pinned-banner-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const banner = readFileSync(
      join(REPO_ROOT, CHROME, "ThreadPinnedBannerView.tsx"),
      "utf8",
    );
    expect(banner).toContain("ThreadPinnedPresentCueView");
    expect(banner).toContain("ThreadPinnedLabelCueView");
    expect(banner).toContain("ThreadPinnedUnpinCueView");
    expect(banner).toContain("ThreadPinnedBusyCueView");
    expect(banner).toContain("ThreadPinnedBannerCueView");
    expect(banner).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-pinned-present-cue");
    expect(css).toContain(".pt-thread-pinned-label-cue");
    expect(css).toContain(".pt-thread-pinned-unpin-cue");
    expect(css).toContain(".pt-thread-pinned-busy-cue");
    expect(css).toContain(".pt-thread-pinned-banner-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
