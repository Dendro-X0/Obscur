/**
 * U87 / #2237 — L-BATCH: thread-archived-banner pack (5 slices · one tip).
 * Soft L3 invent not claimed · archive sync Pass not claimed ·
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

describe("U87 thread-archived-banner L-BATCH chrome", () => {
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
        "specs/backend/u87-thread-archived-banner-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U87");
    expect(design).toContain("formatThreadArchivedPresentCueLabel");
    expect(design).toContain("formatThreadArchivedLabelCueLabel");
    expect(design).toContain("formatThreadArchivedUnarchiveCueLabel");
    expect(design).toContain("formatThreadArchivedBusyCueLabel");
    expect(design).toContain("formatThreadArchivedBannerCueLabel");
    expect(design).toContain("#2238");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/archive sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-thread-archived-present-cue-label.ts",
      "format-thread-archived-label-cue-label.ts",
      "format-thread-archived-unarchive-cue-label.ts",
      "format-thread-archived-busy-cue-label.ts",
      "format-thread-archived-banner-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ThreadArchivedPresentCueView.tsx", "pt-thread-archived-present-cue"],
      ["ThreadArchivedLabelCueView.tsx", "pt-thread-archived-label-cue"],
      ["ThreadArchivedUnarchiveCueView.tsx", "pt-thread-archived-unarchive-cue"],
      ["ThreadArchivedBusyCueView.tsx", "pt-thread-archived-busy-cue"],
      ["ThreadArchivedBannerCueView.tsx", "pt-thread-archived-banner-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const banner = readFileSync(
      join(REPO_ROOT, CHROME, "ThreadArchivedBannerView.tsx"),
      "utf8",
    );
    expect(banner).toContain("ThreadArchivedPresentCueView");
    expect(banner).toContain("ThreadArchivedLabelCueView");
    expect(banner).toContain("ThreadArchivedUnarchiveCueView");
    expect(banner).toContain("ThreadArchivedBusyCueView");
    expect(banner).toContain("ThreadArchivedBannerCueView");
    expect(banner).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-archived-present-cue");
    expect(css).toContain(".pt-thread-archived-label-cue");
    expect(css).toContain(".pt-thread-archived-unarchive-cue");
    expect(css).toContain(".pt-thread-archived-busy-cue");
    expect(css).toContain(".pt-thread-archived-banner-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
