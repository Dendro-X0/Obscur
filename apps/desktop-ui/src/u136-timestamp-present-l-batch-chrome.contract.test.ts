/**
 * U136 / #2286 — L-BATCH: timestamp-present pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · clock sync Pass not claimed ·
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

describe("U136 timestamp-present L-BATCH chrome", () => {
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
        "specs/backend/u136-timestamp-present-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U136");
    expect(design).toContain("formatTimestampPresentPresentCueLabel");
    expect(design).toContain("formatTimestampPresentLabelCueLabel");
    expect(design).toContain("formatTimestampPresentActiveCueLabel");
    expect(design).toContain("formatTimestampPresentVisibleCueLabel");
    expect(design).toContain("formatTimestampPresentShownCueLabel");
    expect(design).toContain("#2287");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/clock sync\s*\*\*Pass\*\*/);

    const helpers = [
      "format-timestamp-present-present-cue-label.ts",
      "format-timestamp-present-label-cue-label.ts",
      "format-timestamp-present-active-cue-label.ts",
      "format-timestamp-present-visible-cue-label.ts",
      "format-timestamp-present-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["TimestampPresentPresentCueView.tsx", "pt-timestamp-present-present-cue"],
      ["TimestampPresentLabelCueView.tsx", "pt-timestamp-present-label-cue"],
      ["TimestampPresentActiveCueView.tsx", "pt-timestamp-present-active-cue"],
      ["TimestampPresentVisibleCueView.tsx", "pt-timestamp-present-visible-cue"],
      ["TimestampPresentShownCueView.tsx", "pt-timestamp-present-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "TimestampPresentCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("TimestampPresentPresentCueView");
    expect(host).toContain("TimestampPresentLabelCueView");
    expect(host).toContain("TimestampPresentActiveCueView");
    expect(host).toContain("TimestampPresentVisibleCueView");
    expect(host).toContain("TimestampPresentShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-timestamp-present-present-cue");
    expect(css).toContain(".pt-timestamp-present-label-cue");
    expect(css).toContain(".pt-timestamp-present-active-cue");
    expect(css).toContain(".pt-timestamp-present-visible-cue");
    expect(css).toContain(".pt-timestamp-present-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
