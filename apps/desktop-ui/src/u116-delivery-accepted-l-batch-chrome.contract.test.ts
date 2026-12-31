/**
 * U116 / #2266 — L-BATCH: delivery-accepted pack (5 slices · one tip).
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

describe("U116 delivery-accepted L-BATCH chrome", () => {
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
        "specs/backend/u116-delivery-accepted-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U116");
    expect(design).toContain("formatDeliveryAcceptedPresentCueLabel");
    expect(design).toContain("formatDeliveryAcceptedLabelCueLabel");
    expect(design).toContain("formatDeliveryAcceptedAcceptedCueLabel");
    expect(design).toContain("formatDeliveryAcceptedVisibleCueLabel");
    expect(design).toContain("formatDeliveryAcceptedShownCueLabel");
    expect(design).toContain("#2267");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delivered invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-delivery-accepted-present-cue-label.ts",
      "format-delivery-accepted-label-cue-label.ts",
      "format-delivery-accepted-accepted-cue-label.ts",
      "format-delivery-accepted-visible-cue-label.ts",
      "format-delivery-accepted-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["DeliveryAcceptedPresentCueView.tsx", "pt-delivery-accepted-present-cue"],
      ["DeliveryAcceptedLabelCueView.tsx", "pt-delivery-accepted-label-cue"],
      ["DeliveryAcceptedAcceptedCueView.tsx", "pt-delivery-accepted-accepted-cue"],
      ["DeliveryAcceptedVisibleCueView.tsx", "pt-delivery-accepted-visible-cue"],
      ["DeliveryAcceptedShownCueView.tsx", "pt-delivery-accepted-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "DeliveryAcceptedCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("DeliveryAcceptedPresentCueView");
    expect(host).toContain("DeliveryAcceptedLabelCueView");
    expect(host).toContain("DeliveryAcceptedAcceptedCueView");
    expect(host).toContain("DeliveryAcceptedVisibleCueView");
    expect(host).toContain("DeliveryAcceptedShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-delivery-accepted-present-cue");
    expect(css).toContain(".pt-delivery-accepted-label-cue");
    expect(css).toContain(".pt-delivery-accepted-accepted-cue");
    expect(css).toContain(".pt-delivery-accepted-visible-cue");
    expect(css).toContain(".pt-delivery-accepted-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
