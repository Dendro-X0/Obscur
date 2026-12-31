/**
 * U93 / #2243 — L-BATCH: failed-send-retry pack (5 slices · one tip).
 * Soft L3 invent not claimed · delivered invent not claimed ·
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

describe("U93 failed-send-retry L-BATCH chrome", () => {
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
        "specs/backend/u93-failed-send-retry-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U93");
    expect(design).toContain("formatFailedSendRetryPresentCueLabel");
    expect(design).toContain("formatFailedSendRetryLabelCueLabel");
    expect(design).toContain("formatFailedSendRetryActionCueLabel");
    expect(design).toContain("formatFailedSendRetryBusyCueLabel");
    expect(design).toContain("formatFailedSendRetryDisabledCueLabel");
    expect(design).toContain("#2244");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delivered invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-failed-send-retry-present-cue-label.ts",
      "format-failed-send-retry-label-cue-label.ts",
      "format-failed-send-retry-action-cue-label.ts",
      "format-failed-send-retry-busy-cue-label.ts",
      "format-failed-send-retry-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["FailedSendRetryPresentCueView.tsx", "pt-failed-send-retry-present-cue"],
      ["FailedSendRetryLabelCueView.tsx", "pt-failed-send-retry-label-cue"],
      ["FailedSendRetryActionCueView.tsx", "pt-failed-send-retry-action-cue"],
      ["FailedSendRetryBusyCueView.tsx", "pt-failed-send-retry-busy-cue"],
      ["FailedSendRetryDisabledCueView.tsx", "pt-failed-send-retry-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const chip = readFileSync(
      join(REPO_ROOT, CHROME, "FailedSendRetryChip.tsx"),
      "utf8",
    );
    expect(chip).toContain("FailedSendRetryPresentCueView");
    expect(chip).toContain("FailedSendRetryLabelCueView");
    expect(chip).toContain("FailedSendRetryActionCueView");
    expect(chip).toContain("FailedSendRetryBusyCueView");
    expect(chip).toContain("FailedSendRetryDisabledCueView");
    expect(chip).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-failed-send-retry-present-cue");
    expect(css).toContain(".pt-failed-send-retry-label-cue");
    expect(css).toContain(".pt-failed-send-retry-action-cue");
    expect(css).toContain(".pt-failed-send-retry-busy-cue");
    expect(css).toContain(".pt-failed-send-retry-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
