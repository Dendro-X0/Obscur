/**
 * U106 / #2256 — L-BATCH: pending-attachments-count pack (5 slices · one tip).
 * Soft L3 invent not claimed · media upload Pass not claimed ·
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

describe("U106 pending-attachments-count L-BATCH chrome", () => {
  it("pins design · five slices · count wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u106-pending-attachments-count-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U106");
    expect(design).toContain("formatPendingAttachmentsCountPresentCueLabel");
    expect(design).toContain("formatPendingAttachmentsCountLabelCueLabel");
    expect(design).toContain("formatPendingAttachmentsCountClearCueLabel");
    expect(design).toContain("formatPendingAttachmentsCountBusyCueLabel");
    expect(design).toContain("formatPendingAttachmentsCountDisabledCueLabel");
    expect(design).toContain("#2257");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/media upload\s*\*\*Pass\*\*/);

    const helpers = [
      "format-pending-attachments-count-present-cue-label.ts",
      "format-pending-attachments-count-label-cue-label.ts",
      "format-pending-attachments-count-clear-cue-label.ts",
      "format-pending-attachments-count-busy-cue-label.ts",
      "format-pending-attachments-count-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "PendingAttachmentsCountPresentCueView.tsx",
        "pt-pending-attachments-count-present-cue",
      ],
      [
        "PendingAttachmentsCountLabelCueView.tsx",
        "pt-pending-attachments-count-label-cue",
      ],
      [
        "PendingAttachmentsCountClearCueView.tsx",
        "pt-pending-attachments-count-clear-cue",
      ],
      [
        "PendingAttachmentsCountBusyCueView.tsx",
        "pt-pending-attachments-count-busy-cue",
      ],
      [
        "PendingAttachmentsCountDisabledCueView.tsx",
        "pt-pending-attachments-count-disabled-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "PendingAttachmentsCountCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("PendingAttachmentsCountPresentCueView");
    expect(host).toContain("PendingAttachmentsCountLabelCueView");
    expect(host).toContain("PendingAttachmentsCountClearCueView");
    expect(host).toContain("PendingAttachmentsCountBusyCueView");
    expect(host).toContain("PendingAttachmentsCountDisabledCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-pending-attachments-count-present-cue");
    expect(css).toContain(".pt-pending-attachments-count-label-cue");
    expect(css).toContain(".pt-pending-attachments-count-clear-cue");
    expect(css).toContain(".pt-pending-attachments-count-busy-cue");
    expect(css).toContain(".pt-pending-attachments-count-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
