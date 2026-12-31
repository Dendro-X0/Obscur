/**
 * U79 / #2229 — L-BATCH: conversation-row marker pack (5 slices · one tip).
 * Soft L3 invent not claimed · pin/mute/archive/draft/note sync Pass not claimed ·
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

describe("U79 conversation-row marker L-BATCH chrome", () => {
  it("pins design · five slices · row wire · CSS · no MainShell · L-BATCH", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u79-conversation-row-marker-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U79");
    expect(design).toContain("formatConversationRowPinnedCueLabel");
    expect(design).toContain("formatConversationRowMutedCueLabel");
    expect(design).toContain("formatConversationRowArchivedCueLabel");
    expect(design).toContain("formatConversationRowDraftCueLabel");
    expect(design).toContain("formatConversationRowNoteCueLabel");
    expect(design).toContain("#2230");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/pin sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-conversation-row-pinned-cue-label.ts",
      "format-conversation-row-muted-cue-label.ts",
      "format-conversation-row-archived-cue-label.ts",
      "format-conversation-row-draft-cue-label.ts",
      "format-conversation-row-note-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ConversationRowPinnedCueView.tsx", "pt-conversation-row-pinned-cue"],
      ["ConversationRowMutedCueView.tsx", "pt-conversation-row-muted-cue"],
      ["ConversationRowArchivedCueView.tsx", "pt-conversation-row-archived-cue"],
      ["ConversationRowDraftCueView.tsx", "pt-conversation-row-draft-cue"],
      ["ConversationRowNoteCueView.tsx", "pt-conversation-row-note-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const row = readFileSync(join(REPO_ROOT, CHROME, "ConversationRowView.tsx"), "utf8");
    expect(row).toContain("ConversationRowPinnedCueView");
    expect(row).toContain("ConversationRowMutedCueView");
    expect(row).toContain("ConversationRowArchivedCueView");
    expect(row).toContain("ConversationRowDraftCueView");
    expect(row).toContain("ConversationRowNoteCueView");
    expect(row).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-conversation-row-pinned-cue");
    expect(css).toContain(".pt-conversation-row-muted-cue");
    expect(css).toContain(".pt-conversation-row-archived-cue");
    expect(css).toContain(".pt-conversation-row-draft-cue");
    expect(css).toContain(".pt-conversation-row-note-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
