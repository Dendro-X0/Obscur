/**
 * U124 / #2274 — L-BATCH: delete-local-busy pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · delete-for-everyone not claimed ·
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

describe("U124 delete-local-busy L-BATCH chrome", () => {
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
        "specs/backend/u124-delete-local-busy-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U124");
    expect(design).toContain("formatDeleteLocalBusyPresentCueLabel");
    expect(design).toContain("formatDeleteLocalBusyLabelCueLabel");
    expect(design).toContain("formatDeleteLocalBusyBusyCueLabel");
    expect(design).toContain("formatDeleteLocalBusyVisibleCueLabel");
    expect(design).toContain("formatDeleteLocalBusyShownCueLabel");
    expect(design).toContain("#2275");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delete-for-everyone\s*\*\*Pass\*\*/);

    const helpers = [
      "format-delete-local-busy-present-cue-label.ts",
      "format-delete-local-busy-label-cue-label.ts",
      "format-delete-local-busy-busy-cue-label.ts",
      "format-delete-local-busy-visible-cue-label.ts",
      "format-delete-local-busy-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["DeleteLocalBusyPresentCueView.tsx", "pt-delete-local-busy-present-cue"],
      ["DeleteLocalBusyLabelCueView.tsx", "pt-delete-local-busy-label-cue"],
      ["DeleteLocalBusyBusyCueView.tsx", "pt-delete-local-busy-busy-cue"],
      ["DeleteLocalBusyVisibleCueView.tsx", "pt-delete-local-busy-visible-cue"],
      ["DeleteLocalBusyShownCueView.tsx", "pt-delete-local-busy-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "DeleteLocalBusyCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("DeleteLocalBusyPresentCueView");
    expect(host).toContain("DeleteLocalBusyLabelCueView");
    expect(host).toContain("DeleteLocalBusyBusyCueView");
    expect(host).toContain("DeleteLocalBusyVisibleCueView");
    expect(host).toContain("DeleteLocalBusyShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-delete-local-busy-present-cue");
    expect(css).toContain(".pt-delete-local-busy-label-cue");
    expect(css).toContain(".pt-delete-local-busy-busy-cue");
    expect(css).toContain(".pt-delete-local-busy-visible-cue");
    expect(css).toContain(".pt-delete-local-busy-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
