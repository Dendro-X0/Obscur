/**
 * U84 / #2234 — L-BATCH: conversation-list scope pack (5 slices · one tip).
 * Soft L3 invent not claimed · mute/pin/unread sync Pass not claimed ·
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

describe("U84 conversation-list scope L-BATCH chrome", () => {
  it("pins design · five slices · list chrome wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u84-conversation-list-scope-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U84");
    expect(design).toContain("formatConversationListScopeChipsCueLabel");
    expect(design).toContain("formatConversationListActiveScopeCueLabel");
    expect(design).toContain("formatConversationListClearScopeCueLabel");
    expect(design).toContain("formatConversationListSectionCueLabel");
    expect(design).toContain("formatConversationListScopeDisabledCueLabel");
    expect(design).toContain("#2235");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/mute sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-conversation-list-scope-chips-cue-label.ts",
      "format-conversation-list-active-scope-cue-label.ts",
      "format-conversation-list-clear-scope-cue-label.ts",
      "format-conversation-list-section-cue-label.ts",
      "format-conversation-list-scope-disabled-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ConversationListScopeChipsCueView.tsx", "pt-conversation-list-scope-chips-cue"],
      ["ConversationListActiveScopeCueView.tsx", "pt-conversation-list-active-scope-cue"],
      ["ConversationListClearScopeCueView.tsx", "pt-conversation-list-clear-scope-cue"],
      ["ConversationListSectionCueView.tsx", "pt-conversation-list-section-cue"],
      ["ConversationListScopeDisabledCueView.tsx", "pt-conversation-list-scope-disabled-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const chips = readFileSync(
      join(REPO_ROOT, CHROME, "ConversationListScopeChipsView.tsx"),
      "utf8",
    );
    expect(chips).toContain("ConversationListScopeChipsCueView");
    expect(chips).toContain("ConversationListScopeDisabledCueView");
    expect(chips).not.toContain("@/app/features");

    const summary = readFileSync(
      join(REPO_ROOT, CHROME, "ConversationListActiveScopeSummaryView.tsx"),
      "utf8",
    );
    expect(summary).toContain("ConversationListActiveScopeCueView");
    expect(summary).toContain("ConversationListClearScopeCueView");
    expect(summary).not.toContain("@/app/features");

    const section = readFileSync(
      join(REPO_ROOT, CHROME, "ConversationListSectionHeaderView.tsx"),
      "utf8",
    );
    expect(section).toContain("ConversationListSectionCueView");
    expect(section).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-conversation-list-scope-chips-cue");
    expect(css).toContain(".pt-conversation-list-active-scope-cue");
    expect(css).toContain(".pt-conversation-list-clear-scope-cue");
    expect(css).toContain(".pt-conversation-list-section-cue");
    expect(css).toContain(".pt-conversation-list-scope-disabled-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
