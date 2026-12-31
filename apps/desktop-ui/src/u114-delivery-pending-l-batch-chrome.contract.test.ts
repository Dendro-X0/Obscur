/**
 * U114 / #2264 — L-BATCH: delivery-pending pack (5 slices · one tip).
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

describe("U114 delivery-pending L-BATCH chrome", () => {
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
        "specs/backend/u114-delivery-pending-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U114");
    expect(design).toContain("formatDeliveryPendingPresentCueLabel");
    expect(design).toContain("formatDeliveryPendingLabelCueLabel");
    expect(design).toContain("formatDeliveryPendingPendingCueLabel");
    expect(design).toContain("formatDeliveryPendingVisibleCueLabel");
    expect(design).toContain("formatDeliveryPendingShownCueLabel");
    expect(design).toContain("#2265");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delivered invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-delivery-pending-present-cue-label.ts",
      "format-delivery-pending-label-cue-label.ts",
      "format-delivery-pending-pending-cue-label.ts",
      "format-delivery-pending-visible-cue-label.ts",
      "format-delivery-pending-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["DeliveryPendingPresentCueView.tsx", "pt-delivery-pending-present-cue"],
      ["DeliveryPendingLabelCueView.tsx", "pt-delivery-pending-label-cue"],
      ["DeliveryPendingPendingCueView.tsx", "pt-delivery-pending-pending-cue"],
      ["DeliveryPendingVisibleCueView.tsx", "pt-delivery-pending-visible-cue"],
      ["DeliveryPendingShownCueView.tsx", "pt-delivery-pending-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "DeliveryPendingCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("DeliveryPendingPresentCueView");
    expect(host).toContain("DeliveryPendingLabelCueView");
    expect(host).toContain("DeliveryPendingPendingCueView");
    expect(host).toContain("DeliveryPendingVisibleCueView");
    expect(host).toContain("DeliveryPendingShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-delivery-pending-present-cue");
    expect(css).toContain(".pt-delivery-pending-label-cue");
    expect(css).toContain(".pt-delivery-pending-pending-cue");
    expect(css).toContain(".pt-delivery-pending-visible-cue");
    expect(css).toContain(".pt-delivery-pending-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
