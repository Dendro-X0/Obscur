/**
 * U125 / #2275 — L-BATCH: copy-plaintext-available pack (5 slices · one tip).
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

describe("U125 copy-plaintext-available L-BATCH chrome", () => {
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
        "specs/backend/u125-copy-plaintext-available-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U125");
    expect(design).toContain("formatCopyPlaintextAvailablePresentCueLabel");
    expect(design).toContain("formatCopyPlaintextAvailableLabelCueLabel");
    expect(design).toContain("formatCopyPlaintextAvailableAvailableCueLabel");
    expect(design).toContain("formatCopyPlaintextAvailableVisibleCueLabel");
    expect(design).toContain("formatCopyPlaintextAvailableShownCueLabel");
    expect(design).toContain("#2276");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/peer share invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-copy-plaintext-available-present-cue-label.ts",
      "format-copy-plaintext-available-label-cue-label.ts",
      "format-copy-plaintext-available-available-cue-label.ts",
      "format-copy-plaintext-available-visible-cue-label.ts",
      "format-copy-plaintext-available-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "CopyPlaintextAvailablePresentCueView.tsx",
        "pt-copy-plaintext-available-present-cue",
      ],
      [
        "CopyPlaintextAvailableLabelCueView.tsx",
        "pt-copy-plaintext-available-label-cue",
      ],
      [
        "CopyPlaintextAvailableAvailableCueView.tsx",
        "pt-copy-plaintext-available-available-cue",
      ],
      [
        "CopyPlaintextAvailableVisibleCueView.tsx",
        "pt-copy-plaintext-available-visible-cue",
      ],
      [
        "CopyPlaintextAvailableShownCueView.tsx",
        "pt-copy-plaintext-available-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "CopyPlaintextAvailableCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("CopyPlaintextAvailablePresentCueView");
    expect(host).toContain("CopyPlaintextAvailableLabelCueView");
    expect(host).toContain("CopyPlaintextAvailableAvailableCueView");
    expect(host).toContain("CopyPlaintextAvailableVisibleCueView");
    expect(host).toContain("CopyPlaintextAvailableShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-copy-plaintext-available-present-cue");
    expect(css).toContain(".pt-copy-plaintext-available-label-cue");
    expect(css).toContain(".pt-copy-plaintext-available-available-cue");
    expect(css).toContain(".pt-copy-plaintext-available-visible-cue");
    expect(css).toContain(".pt-copy-plaintext-available-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
