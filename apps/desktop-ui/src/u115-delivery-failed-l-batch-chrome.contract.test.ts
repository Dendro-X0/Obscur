/**
 * U115 / #2265 — L-BATCH: delivery-failed pack (5 slices · one tip).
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

describe("U115 delivery-failed L-BATCH chrome", () => {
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
        "specs/backend/u115-delivery-failed-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U115");
    expect(design).toContain("formatDeliveryFailedPresentCueLabel");
    expect(design).toContain("formatDeliveryFailedLabelCueLabel");
    expect(design).toContain("formatDeliveryFailedFailedCueLabel");
    expect(design).toContain("formatDeliveryFailedVisibleCueLabel");
    expect(design).toContain("formatDeliveryFailedShownCueLabel");
    expect(design).toContain("#2266");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delivered invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-delivery-failed-present-cue-label.ts",
      "format-delivery-failed-label-cue-label.ts",
      "format-delivery-failed-failed-cue-label.ts",
      "format-delivery-failed-visible-cue-label.ts",
      "format-delivery-failed-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["DeliveryFailedPresentCueView.tsx", "pt-delivery-failed-present-cue"],
      ["DeliveryFailedLabelCueView.tsx", "pt-delivery-failed-label-cue"],
      ["DeliveryFailedFailedCueView.tsx", "pt-delivery-failed-failed-cue"],
      ["DeliveryFailedVisibleCueView.tsx", "pt-delivery-failed-visible-cue"],
      ["DeliveryFailedShownCueView.tsx", "pt-delivery-failed-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "DeliveryFailedCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("DeliveryFailedPresentCueView");
    expect(host).toContain("DeliveryFailedLabelCueView");
    expect(host).toContain("DeliveryFailedFailedCueView");
    expect(host).toContain("DeliveryFailedVisibleCueView");
    expect(host).toContain("DeliveryFailedShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-delivery-failed-present-cue");
    expect(css).toContain(".pt-delivery-failed-label-cue");
    expect(css).toContain(".pt-delivery-failed-failed-cue");
    expect(css).toContain(".pt-delivery-failed-visible-cue");
    expect(css).toContain(".pt-delivery-failed-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
