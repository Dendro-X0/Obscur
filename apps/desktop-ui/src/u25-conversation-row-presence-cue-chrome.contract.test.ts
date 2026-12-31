/**
 * U25 / #2175 — L-BATCH: presentational conversation-row presence cue.
 * Soft L3 invent not claimed · presence sync Pass not claimed · Tor Verified not claimed ·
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

describe("U25 conversation row presence cue chrome", () => {
  it("pins design · L-BATCH · chip · dot · row + home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u25-conversation-row-presence-cue-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U25");
    expect(design).toContain("ConversationRowPresenceDot");
    expect(design).toContain("formatConversationRowPresenceChip");
    expect(design).toContain("#2176");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/presence sync Pass\s*\*\*Pass\*\*/);

    const chip = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/format-conversation-row-presence-chip.ts"),
      "utf8",
    );
    expect(chip).toContain("Offline");
    expect(chip).not.toContain("@/app/features");

    const dot = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ConversationRowPresenceDot.tsx"),
      "utf8",
    );
    expect(dot).toContain("pt-conversation-row-presence-dot");
    expect(dot).toContain("data-testid=\"conversation-row-presence-dot\"");
    expect(dot).not.toContain("@/app/features");

    const row = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ConversationRowView.tsx"),
      "utf8",
    );
    expect(row).toContain("ConversationRowPresenceDot");
    expect(row).toContain("presenceTone");
    expect(row).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("presenceTone=");
    expect(home).toContain("peerPresence");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-conversation-row-presence-dot");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
