/**
 * U24 / #2174 — L-BATCH: presentational composer quick-emoji insert chrome.
 * Soft L3 invent not claimed · reaction sync Pass not claimed · Tor Verified not claimed ·
 * MainShell not claimed · emoji-picker dump not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { K71_D2_NEXT_SUBTRACT_CLASS_ID } from "./k71-d2-kill-classes";
import { K80_BACKEND_COMPLETE_CLAIMABLE } from "./k80-named-ask-pass-inventory-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U24 composer quick-emoji insert chrome", () => {
  it("pins design · L-BATCH · insert helper · strip · composer + home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u24-composer-quick-emoji-insert-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U24");
    expect(design).toContain("insertComposerQuickEmoji");
    expect(design).toContain("ComposerQuickEmojiStrip");
    expect(design).toContain("#2175");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/reaction sync Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/insert-composer-quick-emoji.ts"),
      "utf8",
    );
    expect(helper).toContain("insertComposerQuickEmoji");
    expect(helper).not.toContain("@/app/features");
    expect(helper).not.toContain("emoji-picker-react");

    const strip = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/donor/ComposerQuickEmojiSurface.tsx"),
      "utf8",
    );
    expect(strip).toContain("pt-composer-quick-emoji");
    expect(strip).toContain("data-testid=\"composer-quick-emoji-strip\"");
    expect(strip).toContain("MESSAGE_REACTION_EMOJI");
    expect(strip).not.toContain("@/app/features");
    expect(strip).not.toContain("emoji-picker-react");

    const composer = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx"),
      "utf8",
    );
    expect(composer).toContain("ComposerQuickEmojiSurface");
    expect(composer).toContain("onInsertEmoji");
    expect(composer).toContain("composer-emoji-toggle");
    expect(composer).not.toContain("ComposerQuickEmojiStrip");
    expect(composer).not.toContain("@/app/features");
    expect(composer).not.toContain("emoji-picker-react");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("insertComposerQuickEmoji");
    expect(home).toContain("onInsertEmoji");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-composer-quick-emoji");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
