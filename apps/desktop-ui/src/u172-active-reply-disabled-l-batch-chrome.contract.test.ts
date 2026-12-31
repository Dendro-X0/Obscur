/**
 * U172 / #2322 — L-BATCH: active-reply-disabled pack (5 slices · one tip).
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

describe("U172 active-reply-disabled L-BATCH chrome", () => {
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
        "specs/backend/u172-active-reply-disabled-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U172");
    expect(design).toContain("formatActiveReplyDisabledPresentCueLabel");
    expect(design).toContain("formatActiveReplyDisabledLabelCueLabel");
    expect(design).toContain("formatActiveReplyDisabledActiveCueLabel");
    expect(design).toContain("formatActiveReplyDisabledVisibleCueLabel");
    expect(design).toContain("formatActiveReplyDisabledShownCueLabel");
    expect(design).toContain("#2323");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty reply Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-active-reply-disabled-present-cue-label.ts",
      "format-active-reply-disabled-label-cue-label.ts",
      "format-active-reply-disabled-active-cue-label.ts",
      "format-active-reply-disabled-visible-cue-label.ts",
      "format-active-reply-disabled-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      [
        "ActiveReplyDisabledPresentCueView.tsx",
        "pt-active-reply-disabled-present-cue",
      ],
      [
        "ActiveReplyDisabledLabelCueView.tsx",
        "pt-active-reply-disabled-label-cue",
      ],
      [
        "ActiveReplyDisabledActiveCueView.tsx",
        "pt-active-reply-disabled-active-cue",
      ],
      [
        "ActiveReplyDisabledVisibleCueView.tsx",
        "pt-active-reply-disabled-visible-cue",
      ],
      [
        "ActiveReplyDisabledShownCueView.tsx",
        "pt-active-reply-disabled-shown-cue",
      ],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ActiveReplyDisabledCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ActiveReplyDisabledPresentCueView");
    expect(host).toContain("ActiveReplyDisabledLabelCueView");
    expect(host).toContain("ActiveReplyDisabledActiveCueView");
    expect(host).toContain("ActiveReplyDisabledVisibleCueView");
    expect(host).toContain("ActiveReplyDisabledShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-active-reply-disabled-present-cue");
    expect(css).toContain(".pt-active-reply-disabled-label-cue");
    expect(css).toContain(".pt-active-reply-disabled-active-cue");
    expect(css).toContain(".pt-active-reply-disabled-visible-cue");
    expect(css).toContain(".pt-active-reply-disabled-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
