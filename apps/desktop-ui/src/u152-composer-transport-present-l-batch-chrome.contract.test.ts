/**
 * U152 / #2302 — L-BATCH: composer-transport-present pack (5 slices · one tip).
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

describe("U152 composer-transport-present L-BATCH chrome", () => {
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
        "specs/backend/u152-composer-transport-present-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U152");
    expect(design).toContain("formatComposerTransportPresentPresentCueLabel");
    expect(design).toContain("formatComposerTransportPresentLabelCueLabel");
    expect(design).toContain("formatComposerTransportPresentActiveCueLabel");
    expect(design).toContain("formatComposerTransportPresentVisibleCueLabel");
    expect(design).toContain("formatComposerTransportPresentShownCueLabel");
    expect(design).toContain("#2303");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live mesh Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-transport-present-present-cue-label.ts",
      "format-composer-transport-present-label-cue-label.ts",
      "format-composer-transport-present-active-cue-label.ts",
      "format-composer-transport-present-visible-cue-label.ts",
      "format-composer-transport-present-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerTransportPresentPresentCueView.tsx",
        "pt-composer-transport-present-present-cue",
      ],
      [
        "ComposerTransportPresentLabelCueView.tsx",
        "pt-composer-transport-present-label-cue",
      ],
      [
        "ComposerTransportPresentActiveCueView.tsx",
        "pt-composer-transport-present-active-cue",
      ],
      [
        "ComposerTransportPresentVisibleCueView.tsx",
        "pt-composer-transport-present-visible-cue",
      ],
      [
        "ComposerTransportPresentShownCueView.tsx",
        "pt-composer-transport-present-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerTransportPresentCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerTransportPresentPresentCueView");
    expect(host).toContain("ComposerTransportPresentLabelCueView");
    expect(host).toContain("ComposerTransportPresentActiveCueView");
    expect(host).toContain("ComposerTransportPresentVisibleCueView");
    expect(host).toContain("ComposerTransportPresentShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-transport-present-present-cue");
    expect(css).toContain(".pt-composer-transport-present-label-cue");
    expect(css).toContain(".pt-composer-transport-present-active-cue");
    expect(css).toContain(".pt-composer-transport-present-visible-cue");
    expect(css).toContain(".pt-composer-transport-present-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
