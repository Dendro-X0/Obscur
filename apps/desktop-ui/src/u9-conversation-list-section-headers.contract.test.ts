/**
 * U9 / #2138 — L-BATCH: conversation list Pinned / Chats section headers.
 * Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U9 conversation list section headers", () => {
  it("pins design · L-BATCH · partition · header · home wire · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u9-conversation-list-section-headers-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U9");
    expect(design).toContain("partitionConversationListSections");
    expect(design).toContain("ConversationListSectionHeaderView");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const partition = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/partition-conversation-list-sections.ts"),
      "utf8",
    );
    expect(partition).toContain("Pinned");
    expect(partition).not.toContain("@/app/features");

    const header = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/ConversationListSectionHeaderView.tsx"),
      "utf8",
    );
    expect(header).toContain("conversation-list-section-header");
    expect(header).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("partitionConversationListSections");
    expect(home).toContain("ConversationListSectionHeaderView");
    expect(home).not.toContain("@/app/features");
    expect(home).not.toContain("MessagingProvider");
  });
});
