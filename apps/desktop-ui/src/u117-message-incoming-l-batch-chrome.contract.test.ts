/**
 * U117 / #2267 — L-BATCH: message-incoming pack (5 slices · one tip).
 * Soft L3 invent not claimed · Continuity invent not claimed · delivered invent not claimed ·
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

describe("U117 message-incoming L-BATCH chrome", () => {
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
        "specs/backend/u117-message-incoming-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U117");
    expect(design).toContain("formatMessageIncomingPresentCueLabel");
    expect(design).toContain("formatMessageIncomingLabelCueLabel");
    expect(design).toContain("formatMessageIncomingIncomingCueLabel");
    expect(design).toContain("formatMessageIncomingVisibleCueLabel");
    expect(design).toContain("formatMessageIncomingShownCueLabel");
    expect(design).toContain("#2268");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delivered invent\s*\*\*Pass\*\*/);

    const helpers = [
      "format-message-incoming-present-cue-label.ts",
      "format-message-incoming-label-cue-label.ts",
      "format-message-incoming-incoming-cue-label.ts",
      "format-message-incoming-visible-cue-label.ts",
      "format-message-incoming-shown-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["MessageIncomingPresentCueView.tsx", "pt-message-incoming-present-cue"],
      ["MessageIncomingLabelCueView.tsx", "pt-message-incoming-label-cue"],
      ["MessageIncomingIncomingCueView.tsx", "pt-message-incoming-incoming-cue"],
      ["MessageIncomingVisibleCueView.tsx", "pt-message-incoming-visible-cue"],
      ["MessageIncomingShownCueView.tsx", "pt-message-incoming-shown-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const host = readFileSync(
      join(REPO_ROOT, CHROME, "MessageIncomingCueView.tsx"),
      "utf8",
    );
    expect(host).toContain("MessageIncomingPresentCueView");
    expect(host).toContain("MessageIncomingLabelCueView");
    expect(host).toContain("MessageIncomingIncomingCueView");
    expect(host).toContain("MessageIncomingVisibleCueView");
    expect(host).toContain("MessageIncomingShownCueView");
    expect(host).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-incoming-present-cue");
    expect(css).toContain(".pt-message-incoming-label-cue");
    expect(css).toContain(".pt-message-incoming-incoming-cue");
    expect(css).toContain(".pt-message-incoming-visible-cue");
    expect(css).toContain(".pt-message-incoming-shown-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
