/**
 * U97 / #2247 — L-BATCH: active-reply pack (5 slices · one tip).
 * Soft L3 invent not claimed · multiparty reply Pass not claimed ·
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

describe("U97 active-reply L-BATCH chrome", () => {
  it("pins design · five slices · reply wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u97-active-reply-l-batch-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U97");
    expect(design).toContain("formatActiveReplyPresentCueLabel");
    expect(design).toContain("formatActiveReplyLabelCueLabel");
    expect(design).toContain("formatActiveReplyClearCueLabel");
    expect(design).toContain("formatActiveReplyBusyCueLabel");
    expect(design).toContain("formatActiveReplyDisabledCueLabel");
    expect(design).toContain("#2248");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty reply\s*\*\*Pass\*\*/);

    const helpers = [
      "format-active-reply-present-cue-label.ts",
      "format-active-reply-label-cue-label.ts",
      "format-active-reply-clear-cue-label.ts",
      "format-active-reply-busy-cue-label.ts",
      "format-active-reply-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ActiveReplyPresentCueView.tsx", "pt-active-reply-present-cue"],
      ["ActiveReplyLabelCueView.tsx", "pt-active-reply-label-cue"],
      ["ActiveReplyClearCueView.tsx", "pt-active-reply-clear-cue"],
      ["ActiveReplyBusyCueView.tsx", "pt-active-reply-busy-cue"],
      ["ActiveReplyDisabledCueView.tsx", "pt-active-reply-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(join(REPO_ROOT, CHROME, "ActiveReplyCueView.tsx"), "utf8");
    expect(host).toContain("ActiveReplyPresentCueView");
    expect(host).toContain("ActiveReplyLabelCueView");
    expect(host).toContain("ActiveReplyClearCueView");
    expect(host).toContain("ActiveReplyBusyCueView");
    expect(host).toContain("ActiveReplyDisabledCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-active-reply-present-cue");
    expect(css).toContain(".pt-active-reply-label-cue");
    expect(css).toContain(".pt-active-reply-clear-cue");
    expect(css).toContain(".pt-active-reply-busy-cue");
    expect(css).toContain(".pt-active-reply-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
