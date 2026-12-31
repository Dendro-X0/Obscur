/**
 * U92 / #2242 — L-BATCH: message-reaction-chips pack (5 slices · one tip).
 * Soft L3 invent not claimed · reaction sync Pass not claimed ·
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

describe("U92 message-reaction-chips L-BATCH chrome", () => {
  it("pins design · five slices · chips wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u92-message-reaction-chips-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U92");
    expect(design).toContain("formatMessageReactionChipsPresentCueLabel");
    expect(design).toContain("formatMessageReactionChipsCountCueLabel");
    expect(design).toContain("formatMessageReactionChipsToggleCueLabel");
    expect(design).toContain("formatMessageReactionChipsDisabledCueLabel");
    expect(design).toContain("formatMessageReactionChipsOutgoingCueLabel");
    expect(design).toContain("#2243");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/reaction sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-message-reaction-chips-present-cue-label.ts",
      "format-message-reaction-chips-count-cue-label.ts",
      "format-message-reaction-chips-toggle-cue-label.ts",
      "format-message-reaction-chips-disabled-cue-label.ts",
      "format-message-reaction-chips-outgoing-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["MessageReactionChipsPresentCueView.tsx", "pt-message-reaction-chips-present-cue"],
      ["MessageReactionChipsCountCueView.tsx", "pt-message-reaction-chips-count-cue"],
      ["MessageReactionChipsToggleCueView.tsx", "pt-message-reaction-chips-toggle-cue"],
      ["MessageReactionChipsDisabledCueView.tsx", "pt-message-reaction-chips-disabled-cue"],
      ["MessageReactionChipsOutgoingCueView.tsx", "pt-message-reaction-chips-outgoing-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const chips = readFileSync(
      join(REPO_ROOT, CHROME, "MessageReactionChipsView.tsx"),
      "utf8",
    );
    expect(chips).toContain("MessageReactionChipsPresentCueView");
    expect(chips).toContain("MessageReactionChipsCountCueView");
    expect(chips).toContain("MessageReactionChipsToggleCueView");
    expect(chips).toContain("MessageReactionChipsDisabledCueView");
    expect(chips).toContain("MessageReactionChipsOutgoingCueView");
    expect(chips).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-reaction-chips-present-cue");
    expect(css).toContain(".pt-message-reaction-chips-count-cue");
    expect(css).toContain(".pt-message-reaction-chips-toggle-cue");
    expect(css).toContain(".pt-message-reaction-chips-disabled-cue");
    expect(css).toContain(".pt-message-reaction-chips-outgoing-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
