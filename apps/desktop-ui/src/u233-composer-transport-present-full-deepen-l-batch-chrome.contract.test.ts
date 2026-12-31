/**
 * U233 / #2383 — L-BATCH: composer-transport-present full deepen (5 hosts · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · live mesh invent not claimed ·
 * Tor Verified not claimed · MainShell not claimed · MessageBubble single-cue tips closed ·
 * PresentPresentPresent collision · first-pack two-segment helpers intact.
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

describe("U233 composer-transport-present full deepen L-BATCH chrome", () => {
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
        "specs/backend/u233-composer-transport-present-full-deepen-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U233");
    expect(design).toContain(
      "formatComposerTransportPresentPresentPresentCueLabel",
    );
    expect(design).toContain(
      "formatComposerTransportPresentLabelPresentCueLabel",
    );
    expect(design).toContain(
      "formatComposerTransportPresentActivePresentCueLabel",
    );
    expect(design).toContain(
      "formatComposerTransportPresentVisiblePresentCueLabel",
    );
    expect(design).toContain(
      "formatComposerTransportPresentShownPresentCueLabel",
    );
    expect(design).toContain("#2384");
    expect(design).toContain("PresentPresentPresent");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live mesh invent\s*\*\*Pass\*\*/);

    const firstPackPresent = readFileSync(
      join(
        REPO_ROOT,
        CHROME,
        "format-composer-transport-present-present-cue-label.ts",
      ),
      "utf8",
    );
    expect(firstPackPresent).toContain('return "Present"');
    expect(firstPackPresent).toContain(
      "formatComposerTransportPresentPresentCueLabel",
    );
    expect(firstPackPresent).not.toContain(
      "formatComposerTransportPresentPresentPresentCueLabel",
    );
    const firstPackActive = readFileSync(
      join(
        REPO_ROOT,
        CHROME,
        "format-composer-transport-present-active-cue-label.ts",
      ),
      "utf8",
    );
    expect(firstPackActive).toContain('return "Status"');

    const deepenPresent = readFileSync(
      join(
        REPO_ROOT,
        CHROME,
        "format-composer-transport-present-present-present-cue-label.ts",
      ),
      "utf8",
    );
    expect(deepenPresent).toContain(
      "formatComposerTransportPresentPresentPresentCueLabel",
    );
    expect(deepenPresent).toContain('return "Present"');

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
            `format-composer-transport-present-${hostKebab}-${slice}-cue-label.ts`,
          ),
          "utf8",
        );
        expect(helper).not.toContain("@/app/features");
        const slicePascal = slice[0]!.toUpperCase() + slice.slice(1);
        const view = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `ComposerTransportPresent${hostPascal}${slicePascal}CueView.tsx`,
          ),
          "utf8",
        );
        expect(view).toContain(
          `pt-composer-transport-present-${hostKebab}-${slice}-cue`,
        );
        expect(view).not.toContain("@/app/features");
      }
      const host = readFileSync(
        join(
          REPO_ROOT,
          CHROME,
          `ComposerTransportPresent${hostPascal}CueView.tsx`,
        ),
        "utf8",
      );
      expect(host).toContain(
        `ComposerTransportPresent${hostPascal}PresentCueView`,
      );
      expect(host).toContain(
        `ComposerTransportPresent${hostPascal}ShownCueView`,
      );
      expect(host).not.toContain("@/app/features");
    }

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(
      ".pt-composer-transport-present-present-present-cue",
    );
    expect(css).toContain(".pt-composer-transport-present-label-present-cue");
    expect(css).toContain(".pt-composer-transport-present-active-present-cue");
    expect(css).toContain(".pt-composer-transport-present-active-active-cue");
    expect(css).toContain(".pt-composer-transport-present-visible-present-cue");
    expect(css).toContain(".pt-composer-transport-present-shown-present-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
