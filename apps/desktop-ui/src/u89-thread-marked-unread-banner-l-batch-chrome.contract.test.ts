/**
 * U89 / #2239 — L-BATCH: thread-marked-unread-banner pack (5 slices · one tip).
 * Soft L3 invent not claimed · unread sync Pass not claimed ·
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

describe("U89 thread-marked-unread-banner L-BATCH chrome", () => {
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
        "specs/backend/u89-thread-marked-unread-banner-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U89");
    expect(design).toContain("formatThreadMarkedUnreadPresentCueLabel");
    expect(design).toContain("formatThreadMarkedUnreadLabelCueLabel");
    expect(design).toContain("formatThreadMarkedUnreadMarkReadCueLabel");
    expect(design).toContain("formatThreadMarkedUnreadBusyCueLabel");
    expect(design).toContain("formatThreadMarkedUnreadBannerCueLabel");
    expect(design).toContain("#2240");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/unread sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-thread-marked-unread-present-cue-label.ts",
      "format-thread-marked-unread-label-cue-label.ts",
      "format-thread-marked-unread-mark-read-cue-label.ts",
      "format-thread-marked-unread-busy-cue-label.ts",
      "format-thread-marked-unread-banner-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ThreadMarkedUnreadPresentCueView.tsx", "pt-thread-marked-unread-present-cue"],
      ["ThreadMarkedUnreadLabelCueView.tsx", "pt-thread-marked-unread-label-cue"],
      ["ThreadMarkedUnreadMarkReadCueView.tsx", "pt-thread-marked-unread-mark-read-cue"],
      ["ThreadMarkedUnreadBusyCueView.tsx", "pt-thread-marked-unread-busy-cue"],
      ["ThreadMarkedUnreadBannerCueView.tsx", "pt-thread-marked-unread-banner-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const banner = readFileSync(
      join(REPO_ROOT, CHROME, "ThreadMarkedUnreadBannerView.tsx"),
      "utf8",
    );
    expect(banner).toContain("ThreadMarkedUnreadPresentCueView");
    expect(banner).toContain("ThreadMarkedUnreadLabelCueView");
    expect(banner).toContain("ThreadMarkedUnreadMarkReadCueView");
    expect(banner).toContain("ThreadMarkedUnreadBusyCueView");
    expect(banner).toContain("ThreadMarkedUnreadBannerCueView");
    expect(banner).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-marked-unread-present-cue");
    expect(css).toContain(".pt-thread-marked-unread-label-cue");
    expect(css).toContain(".pt-thread-marked-unread-mark-read-cue");
    expect(css).toContain(".pt-thread-marked-unread-busy-cue");
    expect(css).toContain(".pt-thread-marked-unread-banner-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
