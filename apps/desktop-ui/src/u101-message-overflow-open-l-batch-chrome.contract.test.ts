/**
 * U101 / #2251 — L-BATCH: message-overflow-open pack (5 slices · one tip).
 * Soft L3 invent not claimed · delete-for-everyone not claimed ·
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

describe("U101 message-overflow-open L-BATCH chrome", () => {
  it("pins design · five slices · open wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u101-message-overflow-open-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U101");
    expect(design).toContain("formatMessageOverflowOpenPresentCueLabel");
    expect(design).toContain("formatMessageOverflowOpenLabelCueLabel");
    expect(design).toContain("formatMessageOverflowOpenCloseCueLabel");
    expect(design).toContain("formatMessageOverflowOpenBusyCueLabel");
    expect(design).toContain("formatMessageOverflowOpenDisabledCueLabel");
    expect(design).toContain("#2252");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delete-for-everyone\s*\*\*Pass\*\*/);

    const helpers = [
      "format-message-overflow-open-present-cue-label.ts",
      "format-message-overflow-open-label-cue-label.ts",
      "format-message-overflow-open-close-cue-label.ts",
      "format-message-overflow-open-busy-cue-label.ts",
      "format-message-overflow-open-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["MessageOverflowOpenPresentCueView.tsx", "pt-message-overflow-open-present-cue"],
      ["MessageOverflowOpenLabelCueView.tsx", "pt-message-overflow-open-label-cue"],
      ["MessageOverflowOpenCloseCueView.tsx", "pt-message-overflow-open-close-cue"],
      ["MessageOverflowOpenBusyCueView.tsx", "pt-message-overflow-open-busy-cue"],
      ["MessageOverflowOpenDisabledCueView.tsx", "pt-message-overflow-open-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "MessageOverflowOpenCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("MessageOverflowOpenPresentCueView");
    expect(host).toContain("MessageOverflowOpenLabelCueView");
    expect(host).toContain("MessageOverflowOpenCloseCueView");
    expect(host).toContain("MessageOverflowOpenBusyCueView");
    expect(host).toContain("MessageOverflowOpenDisabledCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-overflow-open-present-cue");
    expect(css).toContain(".pt-message-overflow-open-label-cue");
    expect(css).toContain(".pt-message-overflow-open-close-cue");
    expect(css).toContain(".pt-message-overflow-open-busy-cue");
    expect(css).toContain(".pt-message-overflow-open-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
