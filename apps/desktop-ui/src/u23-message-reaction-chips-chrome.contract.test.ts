/**
 * U23 / #2173 — L-BATCH: presentational message reaction chips + picker.
 * Soft L3 invent not claimed · reaction sync Pass not claimed · Tor Verified not claimed ·
 * MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U23 message reaction chips chrome", () => {
  it("pins design · L-BATCH · emoji · chips · picker · bubble + home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u23-message-reaction-chips-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U23");
    expect(design).toContain("MESSAGE_REACTION_EMOJI");
    expect(design).toContain("MessageReactionChipsView");
    expect(design).toContain("#2174");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/reaction sync Pass\s*\*\*Pass\*\*/);

    const emoji = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/message-reaction-emoji.ts"),
      "utf8",
    );
    expect(emoji).toContain("MESSAGE_REACTION_EMOJI");
    expect(emoji).not.toContain("@/app/features");

    const chips = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageReactionChipsView.tsx"),
      "utf8",
    );
    expect(chips).toContain("pt-message-reaction-chips");
    expect(chips).toContain("data-testid=\"message-reaction-chips\"");
    expect(chips).not.toContain("@/app/features");

    const picker = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageReactionPickerView.tsx"),
      "utf8",
    );
    expect(picker).toContain("pt-message-reaction-picker");
    expect(picker).toContain("data-testid=\"message-reaction-picker\"");
    expect(picker).not.toContain("@/app/features");

    const bubble = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx"),
      "utf8",
    );
    expect(bubble).toContain("MessageReactionChipsView");
    expect(bubble).toContain("MessageReactionPickerView");
    expect(bubble).toContain("onToggleReaction");
    expect(bubble).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("toggleMessageReaction");
    expect(home).toContain("reactionStore");
    expect(home).toContain("onToggleReaction");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");

    const residue = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/message-reactions.ts"),
      "utf8",
    );
    expect(residue).toContain("MESSAGE_REACTIONS_STORAGE_PREFIX");
    expect(residue).toContain("≠ reaction sync Pass");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-reaction-chips");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
