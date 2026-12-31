/**
 * U129 / #2279 — L-BATCH: overflow-menu-available pack (5 slices · one tip).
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

describe("U129 overflow-menu-available L-BATCH chrome", () => {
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
        "specs/backend/u129-overflow-menu-available-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U129");
    expect(design).toContain("formatOverflowMenuAvailablePresentCueLabel");
    expect(design).toContain("formatOverflowMenuAvailableLabelCueLabel");
    expect(design).toContain("formatOverflowMenuAvailableAvailableCueLabel");
    expect(design).toContain("formatOverflowMenuAvailableVisibleCueLabel");
    expect(design).toContain("formatOverflowMenuAvailableShownCueLabel");
    expect(design).toContain("#2280");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delete-for-everyone\s*\*\*Pass\*\*/);

    const helpers = [
      "format-overflow-menu-available-present-cue-label.ts",
      "format-overflow-menu-available-label-cue-label.ts",
      "format-overflow-menu-available-available-cue-label.ts",
      "format-overflow-menu-available-visible-cue-label.ts",
      "format-overflow-menu-available-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "OverflowMenuAvailablePresentCueView.tsx",
        "pt-overflow-menu-available-present-cue",
      ],
      [
        "OverflowMenuAvailableLabelCueView.tsx",
        "pt-overflow-menu-available-label-cue",
      ],
      [
        "OverflowMenuAvailableAvailableCueView.tsx",
        "pt-overflow-menu-available-available-cue",
      ],
      [
        "OverflowMenuAvailableVisibleCueView.tsx",
        "pt-overflow-menu-available-visible-cue",
      ],
      [
        "OverflowMenuAvailableShownCueView.tsx",
        "pt-overflow-menu-available-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "OverflowMenuAvailableCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("OverflowMenuAvailablePresentCueView");
    expect(host).toContain("OverflowMenuAvailableLabelCueView");
    expect(host).toContain("OverflowMenuAvailableAvailableCueView");
    expect(host).toContain("OverflowMenuAvailableVisibleCueView");
    expect(host).toContain("OverflowMenuAvailableShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-overflow-menu-available-present-cue");
    expect(css).toContain(".pt-overflow-menu-available-label-cue");
    expect(css).toContain(".pt-overflow-menu-available-available-cue");
    expect(css).toContain(".pt-overflow-menu-available-visible-cue");
    expect(css).toContain(".pt-overflow-menu-available-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
