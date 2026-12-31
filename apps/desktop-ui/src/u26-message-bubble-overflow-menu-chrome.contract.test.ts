/**
 * U26 / #2176 — L-BATCH: presentational message-bubble overflow menu.
 * Soft L3 invent not claimed · delete-for-everyone not claimed · Tor Verified not claimed ·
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

describe("U26 message bubble overflow menu chrome", () => {
  it("pins design · L-BATCH · build items · menu · bubble wire · CSS · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u26-message-bubble-overflow-menu-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U26");
    expect(design).toContain("buildMessageBubbleOverflowItems");
    expect(design).toContain("MessageBubbleOverflowMenuView");
    expect(design).toContain("#2177");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delete-for-everyone\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/build-message-bubble-overflow-items.ts"),
      "utf8",
    );
    expect(helper).toContain("deleteLocal");
    expect(helper).not.toContain("deleteForEveryone");
    expect(helper).not.toContain("@/app/features");

    const menu = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageBubbleOverflowMenuView.tsx"),
      "utf8",
    );
    expect(menu).toContain("pt-message-overflow");
    expect(menu).toContain("data-testid=\"message-overflow-menu\"");
    expect(menu).not.toContain("@/app/features");

    const bubble = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/MessageBubbleView.tsx"),
      "utf8",
    );
    expect(bubble).toContain("MessageBubbleOverflowMenuView");
    expect(bubble).toContain("buildMessageBubbleOverflowItems");
    expect(bubble).not.toContain("@/app/features");
    expect(bubble).not.toContain("deleteForEveryone");

    const css = readFileSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"), "utf8");
    expect(css).toContain(".pt-message-overflow-panel");

    expect(K80_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K71_D2_NEXT_SUBTRACT_CLASS_ID).toBe("BACKEND-COMPLETE");
  });
});
