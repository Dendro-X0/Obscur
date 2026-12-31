/**
 * U10 / #2139 — L-BATCH: Groups joined list Pinned / Rooms section headers.
 * Soft L3 invent not claimed · multiparty sync Pass not claimed · Tor Verified not claimed · MainShell not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("U10 Groups joined list section headers", () => {
  it("pins design · L-BATCH · partition restLabel · GroupsDoor wire · no MainShell", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("L-DONOR-VISUAL");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/u10-groups-joined-list-section-headers-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("U10");
    expect(design).toContain("Rooms");
    expect(design).toContain("partitionConversationListSections");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty sync Pass\s*\*\*Pass\*\*/);

    const partition = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/chrome/partition-conversation-list-sections.ts"),
      "utf8",
    );
    expect(partition).toContain("restLabel");
    expect(partition).not.toContain("@/app/features");

    const door = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/groups/GroupsDoor.tsx"),
      "utf8",
    );
    expect(door).toContain("partitionConversationListSections");
    expect(door).toContain("ConversationListSectionHeaderView");
    expect(door).toContain('restLabel: "Rooms"');
    expect(door).toContain("groups-joined-list-section");
    expect(door).not.toContain("@/app/features");
    expect(door).not.toContain("MessagingProvider");
  });
});
