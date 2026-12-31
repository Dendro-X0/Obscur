/**
 * U127 / #2277 — L-BATCH: retry-failed-send-available pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · delivered invent not claimed ·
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

describe("U127 retry-failed-send-available L-BATCH chrome", () => {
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
        "specs/backend/u127-retry-failed-send-available-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U127");
    expect(design).toContain("formatRetryFailedSendAvailablePresentCueLabel");
    expect(design).toContain("formatRetryFailedSendAvailableLabelCueLabel");
    expect(design).toContain("formatRetryFailedSendAvailableAvailableCueLabel");
    expect(design).toContain("formatRetryFailedSendAvailableVisibleCueLabel");
    expect(design).toContain("formatRetryFailedSendAvailableShownCueLabel");
    expect(design).toContain("#2278");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delivered invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-retry-failed-send-available-present-cue-label.ts",
      "format-retry-failed-send-available-label-cue-label.ts",
      "format-retry-failed-send-available-available-cue-label.ts",
      "format-retry-failed-send-available-visible-cue-label.ts",
      "format-retry-failed-send-available-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "RetryFailedSendAvailablePresentCueView.tsx",
        "pt-retry-failed-send-available-present-cue",
      ],
      [
        "RetryFailedSendAvailableLabelCueView.tsx",
        "pt-retry-failed-send-available-label-cue",
      ],
      [
        "RetryFailedSendAvailableAvailableCueView.tsx",
        "pt-retry-failed-send-available-available-cue",
      ],
      [
        "RetryFailedSendAvailableVisibleCueView.tsx",
        "pt-retry-failed-send-available-visible-cue",
      ],
      [
        "RetryFailedSendAvailableShownCueView.tsx",
        "pt-retry-failed-send-available-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "RetryFailedSendAvailableCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("RetryFailedSendAvailablePresentCueView");
    expect(host).toContain("RetryFailedSendAvailableLabelCueView");
    expect(host).toContain("RetryFailedSendAvailableAvailableCueView");
    expect(host).toContain("RetryFailedSendAvailableVisibleCueView");
    expect(host).toContain("RetryFailedSendAvailableShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-retry-failed-send-available-present-cue");
    expect(css).toContain(".pt-retry-failed-send-available-label-cue");
    expect(css).toContain(".pt-retry-failed-send-available-available-cue");
    expect(css).toContain(".pt-retry-failed-send-available-visible-cue");
    expect(css).toContain(".pt-retry-failed-send-available-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
