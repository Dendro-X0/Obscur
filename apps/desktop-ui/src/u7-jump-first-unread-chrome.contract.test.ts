/**
 * U7 / #2136 — L-BATCH: jump-to-first-unread presentational chrome.
 * Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U7 jump-to-first-unread chrome", () => {
  it("pins design · L-BATCH · chrome helpers · home wire · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u7-jump-first-unread-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U7");
    expect(design).toContain("JumpToFirstUnreadChip");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/find-first-unread-chrome-key.ts"),
      "utf8",
    );
    expect(helper).toContain("findFirstUnreadChromeKey");
    expect(helper).not.toContain("@/app/features");

    const chip = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/JumpToFirstUnreadChip.tsx"),
      "utf8",
    );
    expect(chip).toContain("jump-to-first-unread-chip");
    expect(chip).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("JumpToFirstUnreadChip");
    expect(home).toContain("onJumpToFirstUnread");
    expect(home).toContain("findFirstUnreadMessageId");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");
  });
});
