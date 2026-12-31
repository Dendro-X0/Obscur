/**
 * U151 / #2301 — L-BATCH: composer-transport-detail pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · live mesh Pass not claimed ·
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

describe("U151 composer-transport-detail L-BATCH chrome", () => {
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
        "specs/backend/u151-composer-transport-detail-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U151");
    expect(design).toContain("formatComposerTransportDetailPresentCueLabel");
    expect(design).toContain("formatComposerTransportDetailLabelCueLabel");
    expect(design).toContain("formatComposerTransportDetailActiveCueLabel");
    expect(design).toContain("formatComposerTransportDetailVisibleCueLabel");
    expect(design).toContain("formatComposerTransportDetailShownCueLabel");
    expect(design).toContain("#2302");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live mesh Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-transport-detail-present-cue-label.ts",
      "format-composer-transport-detail-label-cue-label.ts",
      "format-composer-transport-detail-active-cue-label.ts",
      "format-composer-transport-detail-visible-cue-label.ts",
      "format-composer-transport-detail-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerTransportDetailPresentCueView.tsx",
        "pt-composer-transport-detail-present-cue",
      ],
      [
        "ComposerTransportDetailLabelCueView.tsx",
        "pt-composer-transport-detail-label-cue",
      ],
      [
        "ComposerTransportDetailActiveCueView.tsx",
        "pt-composer-transport-detail-active-cue",
      ],
      [
        "ComposerTransportDetailVisibleCueView.tsx",
        "pt-composer-transport-detail-visible-cue",
      ],
      [
        "ComposerTransportDetailShownCueView.tsx",
        "pt-composer-transport-detail-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerTransportDetailCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerTransportDetailPresentCueView");
    expect(host).toContain("ComposerTransportDetailLabelCueView");
    expect(host).toContain("ComposerTransportDetailActiveCueView");
    expect(host).toContain("ComposerTransportDetailVisibleCueView");
    expect(host).toContain("ComposerTransportDetailShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-transport-detail-present-cue");
    expect(css).toContain(".pt-composer-transport-detail-label-cue");
    expect(css).toContain(".pt-composer-transport-detail-active-cue");
    expect(css).toContain(".pt-composer-transport-detail-visible-cue");
    expect(css).toContain(".pt-composer-transport-detail-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
