/**
 * U180 / #2330 — L-BATCH: emoji-strip-open remainder (close + busy + disabled · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · reaction sync Pass not claimed ·
 * emoji-picker invent not claimed · Tor Verified not claimed · MainShell not claimed ·
 * MessageBubble single-cue tips closed.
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

describe("U180 emoji-strip-open remainder L-BATCH chrome", () => {
  it("pins design · three hosts · cue wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u180-emoji-strip-open-remainder-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U180");
    expect(design).toContain("formatEmojiStripOpenClosePresentCueLabel");
    expect(design).toContain("formatEmojiStripOpenBusyPresentCueLabel");
    expect(design).toContain("formatEmojiStripOpenDisabledPresentCueLabel");
    expect(design).toContain("#2331");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/reaction sync Pass\s*\*\*Pass\*\*/);

    const hosts = [
      [
        "Close",
        "close",
        [
          "present",
          "label",
          "active",
          "visible",
          "shown",
        ],
      ],
      [
        "Busy",
        "busy",
        [
          "present",
          "label",
          "active",
          "visible",
          "shown",
        ],
      ],
      [
        "Disabled",
        "disabled",
        [
          "present",
          "label",
          "active",
          "visible",
          "shown",
        ],
      ],
    ] as const;

    for (const [hostPascal, hostKebab, sliceKebabs] of hosts) {
      for (const slice of sliceKebabs) {
        const helper = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `format-emoji-strip-open-${hostKebab}-${slice}-cue-label.ts`,
          ),
          "utf8",
        );
        expect(helper).not.toContain("@/app/features");
        const slicePascal = slice[0]!.toUpperCase() + slice.slice(1);
        const view = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `EmojiStripOpen${hostPascal}${slicePascal}CueView.tsx`,
          ),
          "utf8",
        );
        expect(view).toContain(`pt-emoji-strip-open-${hostKebab}-${slice}-cue`);
        expect(view).not.toContain("@/app/features");
      }
      const host = readFileSync(
        join(REPO_ROOT, CHROME, `EmojiStripOpen${hostPascal}CueView.tsx`),
        "utf8",
      );
      expect(host).toContain(`EmojiStripOpen${hostPascal}PresentCueView`);
      expect(host).toContain(`EmojiStripOpen${hostPascal}ShownCueView`);
      expect(host).not.toContain("@/app/features");
    }

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-emoji-strip-open-close-present-cue");
    expect(css).toContain(".pt-emoji-strip-open-busy-present-cue");
    expect(css).toContain(".pt-emoji-strip-open-disabled-present-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
