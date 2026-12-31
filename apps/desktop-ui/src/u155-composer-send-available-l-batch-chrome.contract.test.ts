/**
 * U155 / #2305 — L-BATCH: composer-send-available pack (5 slices · one tip).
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

describe("U155 composer-send-available L-BATCH chrome", () => {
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
        "specs/backend/u155-composer-send-available-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U155");
    expect(design).toContain("formatComposerSendAvailablePresentCueLabel");
    expect(design).toContain("formatComposerSendAvailableLabelCueLabel");
    expect(design).toContain("formatComposerSendAvailableActiveCueLabel");
    expect(design).toContain("formatComposerSendAvailableVisibleCueLabel");
    expect(design).toContain("formatComposerSendAvailableShownCueLabel");
    expect(design).toContain("#2306");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live mesh Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-send-available-present-cue-label.ts",
      "format-composer-send-available-label-cue-label.ts",
      "format-composer-send-available-active-cue-label.ts",
      "format-composer-send-available-visible-cue-label.ts",
      "format-composer-send-available-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerSendAvailablePresentCueView.tsx",
        "pt-composer-send-available-present-cue",
      ],
      [
        "ComposerSendAvailableLabelCueView.tsx",
        "pt-composer-send-available-label-cue",
      ],
      [
        "ComposerSendAvailableActiveCueView.tsx",
        "pt-composer-send-available-active-cue",
      ],
      [
        "ComposerSendAvailableVisibleCueView.tsx",
        "pt-composer-send-available-visible-cue",
      ],
      [
        "ComposerSendAvailableShownCueView.tsx",
        "pt-composer-send-available-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerSendAvailableCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerSendAvailablePresentCueView");
    expect(host).toContain("ComposerSendAvailableLabelCueView");
    expect(host).toContain("ComposerSendAvailableActiveCueView");
    expect(host).toContain("ComposerSendAvailableVisibleCueView");
    expect(host).toContain("ComposerSendAvailableShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-send-available-present-cue");
    expect(css).toContain(".pt-composer-send-available-label-cue");
    expect(css).toContain(".pt-composer-send-available-active-cue");
    expect(css).toContain(".pt-composer-send-available-visible-cue");
    expect(css).toContain(".pt-composer-send-available-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
