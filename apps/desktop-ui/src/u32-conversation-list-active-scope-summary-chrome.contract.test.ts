/**
 * U32 / #2182 — L-BATCH: presentational conversation-list active-scope summary.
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

describe("U32 conversation list active-scope summary chrome", () => {
  it("pins design · L-BATCH · format · view · Home wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/u32-conversation-list-active-scope-summary-chrome-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("U32");
    expect(design).toContain("formatConversationListActiveScopeSummary");
    expect(design).toContain("ConversationListActiveScopeSummaryView");
    expect(design).toContain("#2183");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/mute sync Pass\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(
        REPO_ROOT,
        "apps/desktop-ui/src/private-trust/chrome/format-conversation-list-active-scope-summary.ts",
      ),
      "utf8",
    );
    expect(helper).toContain("Filtering:");
    expect(helper).not.toContain("@/app/features");

    const view = readFileSync(
      join(
        REPO_ROOT,
        "apps/desktop-ui/src/private-trust/chrome/ConversationListActiveScopeSummaryView.tsx",
      ),
      "utf8",
    );
    expect(view).toContain("pt-conversation-list-active-scope-summary");
    expect(view).toContain("data-testid=\"conversation-list-active-scope-summary\"");
    expect(view).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("ConversationListActiveScopeSummaryView");
    expect(home).toContain("formatConversationListActiveScopeSummary");
    expect(home).not.toContain("@/app/features");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-conversation-list-active-scope-summary");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
