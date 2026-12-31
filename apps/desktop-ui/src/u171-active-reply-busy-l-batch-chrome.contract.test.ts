/**
 * U171 / #2321 — L-BATCH: active-reply-busy pack (5 slices · one tip).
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

describe("U171 active-reply-busy L-BATCH chrome", () => {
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
        "specs/backend/u171-active-reply-busy-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U171");
    expect(design).toContain("formatActiveReplyBusyPresentCueLabel");
    expect(design).toContain("formatActiveReplyBusyLabelCueLabel");
    expect(design).toContain("formatActiveReplyBusyActiveCueLabel");
    expect(design).toContain("formatActiveReplyBusyVisibleCueLabel");
    expect(design).toContain("formatActiveReplyBusyShownCueLabel");
    expect(design).toContain("#2322");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty reply Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-active-reply-busy-present-cue-label.ts",
      "format-active-reply-busy-label-cue-label.ts",
      "format-active-reply-busy-active-cue-label.ts",
      "format-active-reply-busy-visible-cue-label.ts",
      "format-active-reply-busy-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ActiveReplyBusyPresentCueView.tsx", "pt-active-reply-busy-present-cue"],
      ["ActiveReplyBusyLabelCueView.tsx", "pt-active-reply-busy-label-cue"],
      ["ActiveReplyBusyActiveCueView.tsx", "pt-active-reply-busy-active-cue"],
      ["ActiveReplyBusyVisibleCueView.tsx", "pt-active-reply-busy-visible-cue"],
      ["ActiveReplyBusyShownCueView.tsx", "pt-active-reply-busy-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "ActiveReplyBusyCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("ActiveReplyBusyPresentCueView");
    expect(host).toContain("ActiveReplyBusyLabelCueView");
    expect(host).toContain("ActiveReplyBusyActiveCueView");
    expect(host).toContain("ActiveReplyBusyVisibleCueView");
    expect(host).toContain("ActiveReplyBusyShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-active-reply-busy-present-cue");
    expect(css).toContain(".pt-active-reply-busy-label-cue");
    expect(css).toContain(".pt-active-reply-busy-active-cue");
    expect(css).toContain(".pt-active-reply-busy-visible-cue");
    expect(css).toContain(".pt-active-reply-busy-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
