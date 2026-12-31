/**
 * U126 / #2276 — L-BATCH: copy-plaintext-busy pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · peer share invent not claimed ·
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

describe("U126 copy-plaintext-busy L-BATCH chrome", () => {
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
        "specs/backend/u126-copy-plaintext-busy-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U126");
    expect(design).toContain("formatCopyPlaintextBusyPresentCueLabel");
    expect(design).toContain("formatCopyPlaintextBusyLabelCueLabel");
    expect(design).toContain("formatCopyPlaintextBusyBusyCueLabel");
    expect(design).toContain("formatCopyPlaintextBusyVisibleCueLabel");
    expect(design).toContain("formatCopyPlaintextBusyShownCueLabel");
    expect(design).toContain("#2277");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/peer share invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-copy-plaintext-busy-present-cue-label.ts",
      "format-copy-plaintext-busy-label-cue-label.ts",
      "format-copy-plaintext-busy-busy-cue-label.ts",
      "format-copy-plaintext-busy-visible-cue-label.ts",
      "format-copy-plaintext-busy-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["CopyPlaintextBusyPresentCueView.tsx", "pt-copy-plaintext-busy-present-cue"],
      ["CopyPlaintextBusyLabelCueView.tsx", "pt-copy-plaintext-busy-label-cue"],
      ["CopyPlaintextBusyBusyCueView.tsx", "pt-copy-plaintext-busy-busy-cue"],
      ["CopyPlaintextBusyVisibleCueView.tsx", "pt-copy-plaintext-busy-visible-cue"],
      ["CopyPlaintextBusyShownCueView.tsx", "pt-copy-plaintext-busy-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "CopyPlaintextBusyCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("CopyPlaintextBusyPresentCueView");
    expect(host).toContain("CopyPlaintextBusyLabelCueView");
    expect(host).toContain("CopyPlaintextBusyBusyCueView");
    expect(host).toContain("CopyPlaintextBusyVisibleCueView");
    expect(host).toContain("CopyPlaintextBusyShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-copy-plaintext-busy-present-cue");
    expect(css).toContain(".pt-copy-plaintext-busy-label-cue");
    expect(css).toContain(".pt-copy-plaintext-busy-busy-cue");
    expect(css).toContain(".pt-copy-plaintext-busy-visible-cue");
    expect(css).toContain(".pt-copy-plaintext-busy-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
