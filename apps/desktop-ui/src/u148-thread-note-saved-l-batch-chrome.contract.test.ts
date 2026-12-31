/**
 * U148 / #2298 — L-BATCH: thread-note-saved pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · note sync Pass not claimed ·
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

describe("U148 thread-note-saved L-BATCH chrome", () => {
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
        "specs/backend/u148-thread-note-saved-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U148");
    expect(design).toContain("formatThreadNoteSavedPresentCueLabel");
    expect(design).toContain("formatThreadNoteSavedLabelCueLabel");
    expect(design).toContain("formatThreadNoteSavedActiveCueLabel");
    expect(design).toContain("formatThreadNoteSavedVisibleCueLabel");
    expect(design).toContain("formatThreadNoteSavedShownCueLabel");
    expect(design).toContain("#2299");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/note sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-thread-note-saved-present-cue-label.ts",
      "format-thread-note-saved-label-cue-label.ts",
      "format-thread-note-saved-active-cue-label.ts",
      "format-thread-note-saved-visible-cue-label.ts",
      "format-thread-note-saved-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ThreadNoteSavedPresentCueView.tsx", "pt-thread-note-saved-present-cue"],
      ["ThreadNoteSavedLabelCueView.tsx", "pt-thread-note-saved-label-cue"],
      ["ThreadNoteSavedActiveCueView.tsx", "pt-thread-note-saved-active-cue"],
      ["ThreadNoteSavedVisibleCueView.tsx", "pt-thread-note-saved-visible-cue"],
      ["ThreadNoteSavedShownCueView.tsx", "pt-thread-note-saved-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ThreadNoteSavedCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ThreadNoteSavedPresentCueView");
    expect(host).toContain("ThreadNoteSavedLabelCueView");
    expect(host).toContain("ThreadNoteSavedActiveCueView");
    expect(host).toContain("ThreadNoteSavedVisibleCueView");
    expect(host).toContain("ThreadNoteSavedShownCueView");
    expect(host).toContain("onClear");
    expect(host).toContain("Clear note");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-thread-note-saved-present-cue");
    expect(css).toContain(".pt-thread-note-saved-label-cue");
    expect(css).toContain(".pt-thread-note-saved-active-cue");
    expect(css).toContain(".pt-thread-note-saved-visible-cue");
    expect(css).toContain(".pt-thread-note-saved-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
