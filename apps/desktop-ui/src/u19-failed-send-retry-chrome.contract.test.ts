/**
 * U19 / #2158 — L-BATCH: presentational failed-send retry chrome.
 * Soft L3 invent not claimed · delivered invent not claimed · Tor Verified not claimed ·
 * B3/B4 Pass not claimed · backend complete not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U19 failed send retry chrome", () => {
  it("pins design · L-BATCH · helper · chip · bubble + home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u19-failed-send-retry-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U19");
    expect(design).toContain("formatFailedSendRetryLabel");
    expect(design).toContain("FailedSendRetryChip");
    expect(design).toContain("#2159");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delivered invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/backend complete\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/format-failed-send-retry-label.ts"),
      "utf8",
    );
    expect(helper).toContain("Retry");
    expect(helper).not.toContain("@/app/features");

    const chip = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/FailedSendRetryChip.tsx"),
      "utf8",
    );
    expect(chip).toContain("pt-failed-send-retry");
    expect(chip).toContain("data-testid=\"failed-send-retry\"");
    expect(chip).not.toContain("@/app/features");

    const bubble = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx"),
      "utf8",
    );
    expect(bubble).toContain("FailedSendRetryChip");
    expect(bubble).toContain("onRetryFailedSend");
    expect(bubble).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("onRetryFailedSend");
    expect(home).toContain("Retry draft loaded");
    expect(home).toContain("≠ delivered invent");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-failed-send-retry");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
