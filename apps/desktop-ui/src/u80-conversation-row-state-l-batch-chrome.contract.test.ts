/**
 * U80 / #2230 — L-BATCH: conversation-row state pack (5 slices · one tip).
 * Soft L3 invent not claimed · unread/presence/settings sync Pass not claimed ·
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

describe("U80 conversation-row state L-BATCH chrome", () => {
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
        "specs/backend/u80-conversation-row-state-l-batch-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U80");
    expect(design).toContain("formatConversationRowUnreadCueLabel");
    expect(design).toContain("formatConversationRowSelectedCueLabel");
    expect(design).toContain("formatConversationRowMetaTimeCueLabel");
    expect(design).toContain("formatConversationRowCompactCueLabel");
    expect(design).toContain("formatConversationRowPresenceCueLabel");
    expect(design).toContain("#2231");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/unread sync Pass\s*\*\*Pass\*\*/);

    const helpers = [
      "format-conversation-row-unread-cue-label.ts",
      "format-conversation-row-selected-cue-label.ts",
      "format-conversation-row-meta-time-cue-label.ts",
      "format-conversation-row-compact-cue-label.ts",
      "format-conversation-row-presence-cue-label.ts",
    ];
    for (const file of helpers) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).not.toContain("@/app/features");
    }

    const views = [
      ["ConversationRowUnreadCueView.tsx", "pt-conversation-row-unread-cue"],
      ["ConversationRowSelectedCueView.tsx", "pt-conversation-row-selected-cue"],
      ["ConversationRowMetaTimeCueView.tsx", "pt-conversation-row-meta-time-cue"],
      ["ConversationRowCompactCueView.tsx", "pt-conversation-row-compact-cue"],
      ["ConversationRowPresenceCueView.tsx", "pt-conversation-row-presence-cue"],
    ] as const;
    for (const [file, cls] of views) {
      const src = readFileSync(join(REPO_ROOT, CHROME, file), "utf8");
      expect(src).toContain(cls);
      expect(src).not.toContain("@/app/features");
    }

    const row = readFileSync(join(REPO_ROOT, CHROME, "ConversationRowView.tsx"), "utf8");
    expect(row).toContain("ConversationRowUnreadCueView");
    expect(row).toContain("ConversationRowSelectedCueView");
    expect(row).toContain("ConversationRowMetaTimeCueView");
    expect(row).toContain("ConversationRowCompactCueView");
    expect(row).toContain("ConversationRowPresenceCueView");
    expect(row).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-conversation-row-unread-cue");
    expect(css).toContain(".pt-conversation-row-selected-cue");
    expect(css).toContain(".pt-conversation-row-meta-time-cue");
    expect(css).toContain(".pt-conversation-row-compact-cue");
    expect(css).toContain(".pt-conversation-row-presence-cue");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
