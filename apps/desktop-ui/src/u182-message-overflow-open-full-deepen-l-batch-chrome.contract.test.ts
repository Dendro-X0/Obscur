/**
 * U182 / #2332 — L-BATCH: message-overflow-open full deepen (5 hosts · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · delete-for-everyone invent not claimed ·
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

describe("U182 message-overflow-open full deepen L-BATCH chrome", () => {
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
        "specs/backend/u182-message-overflow-open-full-deepen-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U182");
    expect(design).toContain("formatMessageOverflowOpenPresentPresentCueLabel");
    expect(design).toContain("formatMessageOverflowOpenLabelPresentCueLabel");
    expect(design).toContain("formatMessageOverflowOpenClosePresentCueLabel");
    expect(design).toContain("formatMessageOverflowOpenBusyPresentCueLabel");
    expect(design).toContain("formatMessageOverflowOpenDisabledPresentCueLabel");
    expect(design).toContain("#2333");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delete-for-everyone invent\s*\*\*Pass\*\*/);

    const hosts = [
      ["Present", "present"],
      ["Label", "label"],
      ["Close", "close"],
      ["Busy", "busy"],
      ["Disabled", "disabled"],
    ] as const;
    const sliceKebabs = ["present", "label", "active", "visible", "shown"] as const;

    for (const [hostPascal, hostKebab] of hosts) {
      for (const slice of sliceKebabs) {
        const helper = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `format-message-overflow-open-${hostKebab}-${slice}-cue-label.ts`,
          ),
          "utf8",
        );
        expect(helper).not.toContain("@/app/features");
        const slicePascal = slice[0]!.toUpperCase() + slice.slice(1);
        const view = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `MessageOverflowOpen${hostPascal}${slicePascal}CueView.tsx`,
          ),
          "utf8",
        );
        expect(view).toContain(
          `pt-message-overflow-open-${hostKebab}-${slice}-cue`,
        );
        expect(view).not.toContain("@/app/features");
      }
      const host = readFileSync(
        join(REPO_ROOT, CHROME, `MessageOverflowOpen${hostPascal}CueView.tsx`),
        "utf8",
      );
      expect(host).toContain(`MessageOverflowOpen${hostPascal}PresentCueView`);
      expect(host).toContain(`MessageOverflowOpen${hostPascal}ShownCueView`);
      expect(host).not.toContain("@/app/features");
    }

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-overflow-open-present-present-cue");
    expect(css).toContain(".pt-message-overflow-open-label-present-cue");
    expect(css).toContain(".pt-message-overflow-open-close-present-cue");
    expect(css).toContain(".pt-message-overflow-open-busy-present-cue");
    expect(css).toContain(".pt-message-overflow-open-disabled-present-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
