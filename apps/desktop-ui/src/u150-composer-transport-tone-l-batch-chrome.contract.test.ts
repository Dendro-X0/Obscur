/**
 * U150 / #2300 — L-BATCH: composer-transport-tone pack (5 slices · one tip).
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

describe("U150 composer-transport-tone L-BATCH chrome", () => {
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
        "specs/backend/u150-composer-transport-tone-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U150");
    expect(design).toContain("formatComposerTransportTonePresentCueLabel");
    expect(design).toContain("formatComposerTransportToneLabelCueLabel");
    expect(design).toContain("formatComposerTransportToneActiveCueLabel");
    expect(design).toContain("formatComposerTransportToneVisibleCueLabel");
    expect(design).toContain("formatComposerTransportToneShownCueLabel");
    expect(design).toContain("#2301");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live mesh Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-transport-tone-present-cue-label.ts",
      "format-composer-transport-tone-label-cue-label.ts",
      "format-composer-transport-tone-active-cue-label.ts",
      "format-composer-transport-tone-visible-cue-label.ts",
      "format-composer-transport-tone-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerTransportTonePresentCueView.tsx",
        "pt-composer-transport-tone-present-cue",
      ],
      [
        "ComposerTransportToneLabelCueView.tsx",
        "pt-composer-transport-tone-label-cue",
      ],
      [
        "ComposerTransportToneActiveCueView.tsx",
        "pt-composer-transport-tone-active-cue",
      ],
      [
        "ComposerTransportToneVisibleCueView.tsx",
        "pt-composer-transport-tone-visible-cue",
      ],
      [
        "ComposerTransportToneShownCueView.tsx",
        "pt-composer-transport-tone-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerTransportToneCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerTransportTonePresentCueView");
    expect(host).toContain("ComposerTransportToneLabelCueView");
    expect(host).toContain("ComposerTransportToneActiveCueView");
    expect(host).toContain("ComposerTransportToneVisibleCueView");
    expect(host).toContain("ComposerTransportToneShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-transport-tone-present-cue");
    expect(css).toContain(".pt-composer-transport-tone-label-cue");
    expect(css).toContain(".pt-composer-transport-tone-active-cue");
    expect(css).toContain(".pt-composer-transport-tone-visible-cue");
    expect(css).toContain(".pt-composer-transport-tone-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
