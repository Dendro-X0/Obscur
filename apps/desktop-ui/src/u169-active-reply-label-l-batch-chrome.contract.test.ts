/**
 * U169 / #2319 — L-BATCH: active-reply-label pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · multiparty reply Pass not claimed ·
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

describe("U169 active-reply-label L-BATCH chrome", () => {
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
        "specs/backend/u169-active-reply-label-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U169");
    expect(design).toContain("formatActiveReplyLabelPresentCueLabel");
    expect(design).toContain("formatActiveReplyLabelLabelCueLabel");
    expect(design).toContain("formatActiveReplyLabelActiveCueLabel");
    expect(design).toContain("formatActiveReplyLabelVisibleCueLabel");
    expect(design).toContain("formatActiveReplyLabelShownCueLabel");
    expect(design).toContain("#2320");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty reply Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-active-reply-label-present-cue-label.ts",
      "format-active-reply-label-label-cue-label.ts",
      "format-active-reply-label-active-cue-label.ts",
      "format-active-reply-label-visible-cue-label.ts",
      "format-active-reply-label-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ActiveReplyLabelPresentCueView.tsx", "pt-active-reply-label-present-cue"],
      ["ActiveReplyLabelLabelCueView.tsx", "pt-active-reply-label-label-cue"],
      ["ActiveReplyLabelActiveCueView.tsx", "pt-active-reply-label-active-cue"],
      ["ActiveReplyLabelVisibleCueView.tsx", "pt-active-reply-label-visible-cue"],
      ["ActiveReplyLabelShownCueView.tsx", "pt-active-reply-label-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ActiveReplyLabelCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ActiveReplyLabelPresentCueView");
    expect(host).toContain("ActiveReplyLabelLabelCueView");
    expect(host).toContain("ActiveReplyLabelActiveCueView");
    expect(host).toContain("ActiveReplyLabelVisibleCueView");
    expect(host).toContain("ActiveReplyLabelShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-active-reply-label-present-cue");
    expect(css).toContain(".pt-active-reply-label-label-cue");
    expect(css).toContain(".pt-active-reply-label-active-cue");
    expect(css).toContain(".pt-active-reply-label-visible-cue");
    expect(css).toContain(".pt-active-reply-label-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
