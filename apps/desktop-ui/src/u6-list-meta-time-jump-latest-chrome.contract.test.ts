/**
 * U6 / #2135 — L-BATCH: conversation list meta time + jump-latest when scrolled away.
 * Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U6 list meta time + jump-latest chrome", () => {
  it("pins design · L-BATCH · chrome helpers · home wire · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u6-list-meta-time-jump-latest-chrome-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U6");
    expect(design).toContain("metaTime");
    expect(design).toContain("JumpToLatestChip");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const near = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/is-near-thread-bottom.ts"),
      "utf8",
    );
    expect(near).toContain("isNearThreadBottom");
    expect(near).not.toContain("@/app/features");

    const chip = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/JumpToLatestChip.tsx"),
      "utf8",
    );
    expect(chip).toContain("jump-to-latest-chip");
    expect(chip).not.toContain("@/app/features");

    const row = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ConversationRowView.tsx"),
      "utf8",
    );
    expect(row).toContain("metaTime");
    expect(row).toContain("conversation-row-meta-time");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("metaTime=");
    expect(home).toContain("JumpToLatestChip");
    expect(home).toContain("isNearThreadBottom");
    expect(home).toContain("formatMessageTimestamp");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");
  });
});
