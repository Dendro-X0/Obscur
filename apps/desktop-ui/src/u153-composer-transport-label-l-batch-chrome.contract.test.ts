/**
 * U153 / #2303 — L-BATCH: composer-transport-label pack (5 slices · one tip).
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

describe("U153 composer-transport-label L-BATCH chrome", () => {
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
        "specs/backend/u153-composer-transport-label-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U153");
    expect(design).toContain("formatComposerTransportLabelPresentCueLabel");
    expect(design).toContain("formatComposerTransportLabelLabelCueLabel");
    expect(design).toContain("formatComposerTransportLabelActiveCueLabel");
    expect(design).toContain("formatComposerTransportLabelVisibleCueLabel");
    expect(design).toContain("formatComposerTransportLabelShownCueLabel");
    expect(design).toContain("#2304");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live mesh Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-transport-label-present-cue-label.ts",
      "format-composer-transport-label-label-cue-label.ts",
      "format-composer-transport-label-active-cue-label.ts",
      "format-composer-transport-label-visible-cue-label.ts",
      "format-composer-transport-label-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerTransportLabelPresentCueView.tsx",
        "pt-composer-transport-label-present-cue",
      ],
      [
        "ComposerTransportLabelLabelCueView.tsx",
        "pt-composer-transport-label-label-cue",
      ],
      [
        "ComposerTransportLabelActiveCueView.tsx",
        "pt-composer-transport-label-active-cue",
      ],
      [
        "ComposerTransportLabelVisibleCueView.tsx",
        "pt-composer-transport-label-visible-cue",
      ],
      [
        "ComposerTransportLabelShownCueView.tsx",
        "pt-composer-transport-label-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerTransportLabelCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerTransportLabelPresentCueView");
    expect(host).toContain("ComposerTransportLabelLabelCueView");
    expect(host).toContain("ComposerTransportLabelActiveCueView");
    expect(host).toContain("ComposerTransportLabelVisibleCueView");
    expect(host).toContain("ComposerTransportLabelShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-transport-label-present-cue");
    expect(css).toContain(".pt-composer-transport-label-label-cue");
    expect(css).toContain(".pt-composer-transport-label-active-cue");
    expect(css).toContain(".pt-composer-transport-label-visible-cue");
    expect(css).toContain(".pt-composer-transport-label-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
