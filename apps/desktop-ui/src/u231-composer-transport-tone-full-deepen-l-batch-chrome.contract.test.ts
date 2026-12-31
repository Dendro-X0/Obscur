/**
 * U231 / #2381 — L-BATCH: composer-transport-tone full deepen (5 hosts · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · live mesh invent not claimed ·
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

describe("U231 composer-transport-tone full deepen L-BATCH chrome", () => {
  it("pins design · five hosts · cue wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u231-composer-transport-tone-full-deepen-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U231");
    expect(design).toContain(
      "formatComposerTransportTonePresentPresentCueLabel",
    );
    expect(design).toContain("formatComposerTransportToneLabelPresentCueLabel");
    expect(design).toContain(
      "formatComposerTransportToneActivePresentCueLabel",
    );
    expect(design).toContain(
      "formatComposerTransportToneVisiblePresentCueLabel",
    );
    expect(design).toContain("formatComposerTransportToneShownPresentCueLabel");
    expect(design).toContain("#2382");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live mesh invent\s*\*\*Pass\*\*/);

    const firstPackPresent = readFileSync(
      join(
        REPO_ROOT,
        CHROME,
        "format-composer-transport-tone-present-cue-label.ts",
      ),
      "utf8",
    );
    expect(firstPackPresent).toContain('return "Tone"');
    const firstPackActive = readFileSync(
      join(
        REPO_ROOT,
        CHROME,
        "format-composer-transport-tone-active-cue-label.ts",
      ),
      "utf8",
    );
    expect(firstPackActive).toContain('return "Signal"');

    const hosts = [
      ["Present", "present"],
      ["Label", "label"],
      ["Active", "active"],
      ["Visible", "visible"],
      ["Shown", "shown"],
    ] as const;
    const sliceKebabs = ["present", "label", "active", "visible", "shown"] as const;

    for (const [hostPascal, hostKebab] of hosts) {
      for (const slice of sliceKebabs) {
        const helper = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `format-composer-transport-tone-${hostKebab}-${slice}-cue-label.ts`,
          ),
          "utf8",
        );
        expect(helper).not.toContain("@/app/features");
        const slicePascal = slice[0]!.toUpperCase() + slice.slice(1);
        const view = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `ComposerTransportTone${hostPascal}${slicePascal}CueView.tsx`,
          ),
          "utf8",
        );
        expect(view).toContain(
          `pt-composer-transport-tone-${hostKebab}-${slice}-cue`,
        );
        expect(view).not.toContain("@/app/features");
      }
      const host = readFileSync(
        join(REPO_ROOT, CHROME, `ComposerTransportTone${hostPascal}CueView.tsx`),
        "utf8",
      );
      expect(host).toContain(
        `ComposerTransportTone${hostPascal}PresentCueView`,
      );
      expect(host).toContain(`ComposerTransportTone${hostPascal}ShownCueView`);
      expect(host).not.toContain("@/app/features");
    }

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-transport-tone-present-present-cue");
    expect(css).toContain(".pt-composer-transport-tone-label-present-cue");
    expect(css).toContain(".pt-composer-transport-tone-active-present-cue");
    expect(css).toContain(".pt-composer-transport-tone-active-active-cue");
    expect(css).toContain(".pt-composer-transport-tone-visible-present-cue");
    expect(css).toContain(".pt-composer-transport-tone-shown-present-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
