/**
 * U104 / #2254 — L-BATCH: relative-timestamps pack (5 slices · one tip).
 * Soft L3 invent not claimed · clock sync Pass not claimed ·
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

describe("U104 relative-timestamps L-BATCH chrome", () => {
  it("pins design · five slices · timestamps wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u104-relative-timestamps-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U104");
    expect(design).toContain("formatRelativeTimestampsPresentCueLabel");
    expect(design).toContain("formatRelativeTimestampsLabelCueLabel");
    expect(design).toContain("formatRelativeTimestampsClockCueLabel");
    expect(design).toContain("formatRelativeTimestampsBusyCueLabel");
    expect(design).toContain("formatRelativeTimestampsDisabledCueLabel");
    expect(design).toContain("#2255");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/clock sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-relative-timestamps-present-cue-label.ts",
      "format-relative-timestamps-label-cue-label.ts",
      "format-relative-timestamps-clock-cue-label.ts",
      "format-relative-timestamps-busy-cue-label.ts",
      "format-relative-timestamps-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["RelativeTimestampsPresentCueView.tsx", "pt-relative-timestamps-present-cue"],
      ["RelativeTimestampsLabelCueView.tsx", "pt-relative-timestamps-label-cue"],
      ["RelativeTimestampsClockCueView.tsx", "pt-relative-timestamps-clock-cue"],
      ["RelativeTimestampsBusyCueView.tsx", "pt-relative-timestamps-busy-cue"],
      ["RelativeTimestampsDisabledCueView.tsx", "pt-relative-timestamps-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "RelativeTimestampsCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("RelativeTimestampsPresentCueView");
    expect(host).toContain("RelativeTimestampsLabelCueView");
    expect(host).toContain("RelativeTimestampsClockCueView");
    expect(host).toContain("RelativeTimestampsBusyCueView");
    expect(host).toContain("RelativeTimestampsDisabledCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-relative-timestamps-present-cue");
    expect(css).toContain(".pt-relative-timestamps-label-cue");
    expect(css).toContain(".pt-relative-timestamps-clock-cue");
    expect(css).toContain(".pt-relative-timestamps-busy-cue");
    expect(css).toContain(".pt-relative-timestamps-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
