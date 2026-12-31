/**
 * U28 / #2178 — L-BATCH: presentational conversation-list scope chips.
 * Soft L3 invent not claimed · mute sync Pass not claimed · Tor Verified not claimed ·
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

describe("U28 conversation list scope chips chrome", () => {
  it("pins design · L-BATCH · build chips · view · Home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u28-conversation-list-scope-chips-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U28");
    expect(design).toContain("buildConversationListScopeChips");
    expect(design).toContain("ConversationListScopeChipsView");
    expect(design).toContain("#2179");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/mute sync Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/build-conversation-list-scope-chips.ts"),
      "utf8",
    );
    expect(helper).toContain("unread");
    expect(helper).toContain("hideMuted");
    expect(helper).not.toContain("@/app/features");

    const view = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ConversationListScopeChipsView.tsx"),
      "utf8",
    );
    expect(view).toContain("pt-conversation-list-scope-chips");
    expect(view).toContain("data-testid=\"conversation-list-scope-chips\"");
    expect(view).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ConversationListScopeChipsView");
    expect(home).toContain("buildConversationListScopeChips");
    expect(home).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-conversation-list-scope-chips");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
