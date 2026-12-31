/**
 * U88 / #2238 — L-BATCH: thread-muted-banner pack (5 slices · one tip).
 * Soft L3 invent not claimed · mute sync Pass not claimed ·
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

describe("U88 thread-muted-banner L-BATCH chrome", () => {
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
        "specs/backend/u88-thread-muted-banner-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U88");
    expect(design).toContain("formatThreadMutedPresentCueLabel");
    expect(design).toContain("formatThreadMutedLabelCueLabel");
    expect(design).toContain("formatThreadMutedUnmuteCueLabel");
    expect(design).toContain("formatThreadMutedBusyCueLabel");
    expect(design).toContain("formatThreadMutedBannerCueLabel");
    expect(design).toContain("#2239");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/mute sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-thread-muted-present-cue-label.ts",
      "format-thread-muted-label-cue-label.ts",
      "format-thread-muted-unmute-cue-label.ts",
      "format-thread-muted-busy-cue-label.ts",
      "format-thread-muted-banner-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ThreadMutedPresentCueView.tsx", "pt-thread-muted-present-cue"],
      ["ThreadMutedLabelCueView.tsx", "pt-thread-muted-label-cue"],
      ["ThreadMutedUnmuteCueView.tsx", "pt-thread-muted-unmute-cue"],
      ["ThreadMutedBusyCueView.tsx", "pt-thread-muted-busy-cue"],
      ["ThreadMutedBannerCueView.tsx", "pt-thread-muted-banner-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const banner = readFileSync(
      join(REPO_ROOT, CHROME, "ThreadMutedBannerView.tsx"),
      "utf8",
    );
    expect(banner).toContain("ThreadMutedPresentCueView");
    expect(banner).toContain("ThreadMutedLabelCueView");
    expect(banner).toContain("ThreadMutedUnmuteCueView");
    expect(banner).toContain("ThreadMutedBusyCueView");
    expect(banner).toContain("ThreadMutedBannerCueView");
    expect(banner).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-muted-present-cue");
    expect(css).toContain(".pt-thread-muted-label-cue");
    expect(css).toContain(".pt-thread-muted-unmute-cue");
    expect(css).toContain(".pt-thread-muted-busy-cue");
    expect(css).toContain(".pt-thread-muted-banner-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
