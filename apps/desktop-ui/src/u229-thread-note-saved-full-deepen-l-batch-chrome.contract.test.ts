/**
 * U229 / #2379 — L-BATCH: thread-note-saved full deepen (5 hosts · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · note sync invent not claimed ·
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

describe("U229 thread-note-saved full deepen L-BATCH chrome", () => {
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
        "specs/backend/u229-thread-note-saved-full-deepen-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U229");
    expect(design).toContain("formatThreadNoteSavedPresentPresentCueLabel");
    expect(design).toContain("formatThreadNoteSavedLabelPresentCueLabel");
    expect(design).toContain("formatThreadNoteSavedActivePresentCueLabel");
    expect(design).toContain("formatThreadNoteSavedVisiblePresentCueLabel");
    expect(design).toContain("formatThreadNoteSavedShownPresentCueLabel");
    expect(design).toContain("#2380");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/note sync invent\s*\*\*Pass\*\*/);

    const firstPackPresent = readFileSync(
      join(REPO_ROOT, CHROME, "format-thread-note-saved-present-cue-label.ts"),
      "utf8",
    );
    expect(firstPackPresent).toContain('return "Note"');
    const firstPackActive = readFileSync(
      join(REPO_ROOT, CHROME, "format-thread-note-saved-active-cue-label.ts"),
      "utf8",
    );
    expect(firstPackActive).toContain('return "Saved"');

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
            `format-thread-note-saved-${hostKebab}-${slice}-cue-label.ts`,
          ),
          "utf8",
        );
        expect(helper).not.toContain("@/app/features");
        const slicePascal = slice[0]!.toUpperCase() + slice.slice(1);
        const view = readFileSync(
          join(
            REPO_ROOT,
            CHROME,
            `ThreadNoteSaved${hostPascal}${slicePascal}CueView.tsx`,
          ),
          "utf8",
        );
        expect(view).toContain(
          `pt-thread-note-saved-${hostKebab}-${slice}-cue`,
        );
        expect(view).not.toContain("@/app/features");
      }
      const host = readFileSync(
        join(REPO_ROOT, CHROME, `ThreadNoteSaved${hostPascal}CueView.tsx`),
        "utf8",
      );
      expect(host).toContain(`ThreadNoteSaved${hostPascal}PresentCueView`);
      expect(host).toContain(`ThreadNoteSaved${hostPascal}ShownCueView`);
      expect(host).not.toContain("@/app/features");
    }

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-note-saved-present-present-cue");
    expect(css).toContain(".pt-thread-note-saved-label-present-cue");
    expect(css).toContain(".pt-thread-note-saved-active-present-cue");
    expect(css).toContain(".pt-thread-note-saved-active-active-cue");
    expect(css).toContain(".pt-thread-note-saved-visible-present-cue");
    expect(css).toContain(".pt-thread-note-saved-shown-present-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
