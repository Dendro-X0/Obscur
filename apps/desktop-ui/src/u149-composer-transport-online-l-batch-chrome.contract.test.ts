/**
 * U149 / #2299 — L-BATCH: composer-transport-online pack (5 slices · one tip).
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

describe("U149 composer-transport-online L-BATCH chrome", () => {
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
        "specs/backend/u149-composer-transport-online-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U149");
    expect(design).toContain("formatComposerTransportOnlinePresentCueLabel");
    expect(design).toContain("formatComposerTransportOnlineLabelCueLabel");
    expect(design).toContain("formatComposerTransportOnlineActiveCueLabel");
    expect(design).toContain("formatComposerTransportOnlineVisibleCueLabel");
    expect(design).toContain("formatComposerTransportOnlineShownCueLabel");
    expect(design).toContain("#2300");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live mesh Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-composer-transport-online-present-cue-label.ts",
      "format-composer-transport-online-label-cue-label.ts",
      "format-composer-transport-online-active-cue-label.ts",
      "format-composer-transport-online-visible-cue-label.ts",
      "format-composer-transport-online-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ComposerTransportOnlinePresentCueView.tsx",
        "pt-composer-transport-online-present-cue",
      ],
      [
        "ComposerTransportOnlineLabelCueView.tsx",
        "pt-composer-transport-online-label-cue",
      ],
      [
        "ComposerTransportOnlineActiveCueView.tsx",
        "pt-composer-transport-online-active-cue",
      ],
      [
        "ComposerTransportOnlineVisibleCueView.tsx",
        "pt-composer-transport-online-visible-cue",
      ],
      [
        "ComposerTransportOnlineShownCueView.tsx",
        "pt-composer-transport-online-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ComposerTransportOnlineCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ComposerTransportOnlinePresentCueView");
    expect(host).toContain("ComposerTransportOnlineLabelCueView");
    expect(host).toContain("ComposerTransportOnlineActiveCueView");
    expect(host).toContain("ComposerTransportOnlineVisibleCueView");
    expect(host).toContain("ComposerTransportOnlineShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-transport-online-present-cue");
    expect(css).toContain(".pt-composer-transport-online-label-cue");
    expect(css).toContain(".pt-composer-transport-online-active-cue");
    expect(css).toContain(".pt-composer-transport-online-visible-cue");
    expect(css).toContain(".pt-composer-transport-online-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
