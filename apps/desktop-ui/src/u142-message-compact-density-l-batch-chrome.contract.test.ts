/**
 * U142 / #2292 — L-BATCH: message-compact-density pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · settings sync Pass not claimed ·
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

describe("U142 message-compact-density L-BATCH chrome", () => {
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
        "specs/backend/u142-message-compact-density-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U142");
    expect(design).toContain("formatMessageCompactDensityPresentCueLabel");
    expect(design).toContain("formatMessageCompactDensityLabelCueLabel");
    expect(design).toContain("formatMessageCompactDensityActiveCueLabel");
    expect(design).toContain("formatMessageCompactDensityVisibleCueLabel");
    expect(design).toContain("formatMessageCompactDensityShownCueLabel");
    expect(design).toContain("#2293");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/settings sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-message-compact-density-present-cue-label.ts",
      "format-message-compact-density-label-cue-label.ts",
      "format-message-compact-density-active-cue-label.ts",
      "format-message-compact-density-visible-cue-label.ts",
      "format-message-compact-density-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "MessageCompactDensityPresentCueView.tsx",
        "pt-message-compact-density-present-cue",
      ],
      [
        "MessageCompactDensityLabelCueView.tsx",
        "pt-message-compact-density-label-cue",
      ],
      [
        "MessageCompactDensityActiveCueView.tsx",
        "pt-message-compact-density-active-cue",
      ],
      [
        "MessageCompactDensityVisibleCueView.tsx",
        "pt-message-compact-density-visible-cue",
      ],
      [
        "MessageCompactDensityShownCueView.tsx",
        "pt-message-compact-density-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "MessageCompactDensityCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("MessageCompactDensityPresentCueView");
    expect(host).toContain("MessageCompactDensityLabelCueView");
    expect(host).toContain("MessageCompactDensityActiveCueView");
    expect(host).toContain("MessageCompactDensityVisibleCueView");
    expect(host).toContain("MessageCompactDensityShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-compact-density-present-cue");
    expect(css).toContain(".pt-message-compact-density-label-cue");
    expect(css).toContain(".pt-message-compact-density-active-cue");
    expect(css).toContain(".pt-message-compact-density-visible-cue");
    expect(css).toContain(".pt-message-compact-density-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
