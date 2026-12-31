/**
 * U137 / #2287 — L-BATCH: reply-quote-present pack (5 slices · one tip).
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

describe("U137 reply-quote-present L-BATCH chrome", () => {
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
        "specs/backend/u137-reply-quote-present-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U137");
    expect(design).toContain("formatReplyQuotePresentPresentCueLabel");
    expect(design).toContain("formatReplyQuotePresentLabelCueLabel");
    expect(design).toContain("formatReplyQuotePresentActiveCueLabel");
    expect(design).toContain("formatReplyQuotePresentVisibleCueLabel");
    expect(design).toContain("formatReplyQuotePresentShownCueLabel");
    expect(design).toContain("#2288");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty reply invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-reply-quote-present-present-cue-label.ts",
      "format-reply-quote-present-label-cue-label.ts",
      "format-reply-quote-present-active-cue-label.ts",
      "format-reply-quote-present-visible-cue-label.ts",
      "format-reply-quote-present-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ReplyQuotePresentPresentCueView.tsx",
        "pt-reply-quote-present-present-cue",
      ],
      ["ReplyQuotePresentLabelCueView.tsx", "pt-reply-quote-present-label-cue"],
      ["ReplyQuotePresentActiveCueView.tsx", "pt-reply-quote-present-active-cue"],
      [
        "ReplyQuotePresentVisibleCueView.tsx",
        "pt-reply-quote-present-visible-cue",
      ],
      ["ReplyQuotePresentShownCueView.tsx", "pt-reply-quote-present-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ReplyQuotePresentCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ReplyQuotePresentPresentCueView");
    expect(host).toContain("ReplyQuotePresentLabelCueView");
    expect(host).toContain("ReplyQuotePresentActiveCueView");
    expect(host).toContain("ReplyQuotePresentVisibleCueView");
    expect(host).toContain("ReplyQuotePresentShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-reply-quote-present-present-cue");
    expect(css).toContain(".pt-reply-quote-present-label-cue");
    expect(css).toContain(".pt-reply-quote-present-active-cue");
    expect(css).toContain(".pt-reply-quote-present-visible-cue");
    expect(css).toContain(".pt-reply-quote-present-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
