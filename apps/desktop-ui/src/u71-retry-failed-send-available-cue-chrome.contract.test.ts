/**
 * U71 / #2221 — L-BATCH: presentational retry-failed-send-available cue.
 * Soft L3 invent not claimed · delivered invent not claimed · Tor Verified not claimed ·
 * MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U71 retry-failed-send-available cue chrome", () => {
  it("pins design · L-BATCH · label · cue · bubble wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u71-retry-failed-send-available-cue-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U71");
    expect(design).toContain("formatRetryFailedSendAvailableCueLabel");
    expect(design).toContain("RetryFailedSendAvailableCueView");
    expect(design).toContain("#2222");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delivered invent\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(
        REPO_ROOT,
        "apps/desktop-ui/src/private-trust/chrome/format-retry-failed-send-available-cue-label.ts",
      ),
      "utf8",
    );
    expect(helper).toContain("Retry available");
    expect(helper).not.toContain("@/app/features");

    const cue = readFileSync(
      join(
        REPO_ROOT,
        "apps/desktop-ui/src/private-trust/chrome/RetryFailedSendAvailableCueView.tsx",
      ),
      "utf8",
    );
    expect(cue).toContain("pt-retry-failed-send-available-cue");
    expect(cue).toContain('data-testid="retry-failed-send-available-cue"');
    expect(cue).not.toContain("@/app/features");

    const bubble = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx"),
      "utf8",
    );
    expect(bubble).toContain("RetryFailedSendAvailableCueView");
    expect(bubble).toContain("formatRetryFailedSendAvailableCueLabel");
    expect(bubble).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-retry-failed-send-available-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
