/**
 * U132 / #2282 — L-BATCH: reply-action-available pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · multiparty reply invent not claimed ·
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

describe("U132 reply-action-available L-BATCH chrome", () => {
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
        "specs/backend/u132-reply-action-available-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U132");
    expect(design).toContain("formatReplyActionAvailablePresentCueLabel");
    expect(design).toContain("formatReplyActionAvailableLabelCueLabel");
    expect(design).toContain("formatReplyActionAvailableAvailableCueLabel");
    expect(design).toContain("formatReplyActionAvailableVisibleCueLabel");
    expect(design).toContain("formatReplyActionAvailableShownCueLabel");
    expect(design).toContain("#2283");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty reply invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-reply-action-available-present-cue-label.ts",
      "format-reply-action-available-label-cue-label.ts",
      "format-reply-action-available-available-cue-label.ts",
      "format-reply-action-available-visible-cue-label.ts",
      "format-reply-action-available-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ReplyActionAvailablePresentCueView.tsx",
        "pt-reply-action-available-present-cue",
      ],
      [
        "ReplyActionAvailableLabelCueView.tsx",
        "pt-reply-action-available-label-cue",
      ],
      [
        "ReplyActionAvailableAvailableCueView.tsx",
        "pt-reply-action-available-available-cue",
      ],
      [
        "ReplyActionAvailableVisibleCueView.tsx",
        "pt-reply-action-available-visible-cue",
      ],
      [
        "ReplyActionAvailableShownCueView.tsx",
        "pt-reply-action-available-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ReplyActionAvailableCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ReplyActionAvailablePresentCueView");
    expect(host).toContain("ReplyActionAvailableLabelCueView");
    expect(host).toContain("ReplyActionAvailableAvailableCueView");
    expect(host).toContain("ReplyActionAvailableVisibleCueView");
    expect(host).toContain("ReplyActionAvailableShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-reply-action-available-present-cue");
    expect(css).toContain(".pt-reply-action-available-label-cue");
    expect(css).toContain(".pt-reply-action-available-available-cue");
    expect(css).toContain(".pt-reply-action-available-visible-cue");
    expect(css).toContain(".pt-reply-action-available-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
