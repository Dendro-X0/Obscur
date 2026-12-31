/**
 * K56 / #2119 — Home unread row filter + cold-seed subtract.
 * Soft L3 invent not claimed · Tor Verified not claimed · push invent not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K56 Home unread row filter + cold-seed subtract", () => {
  it("pins design · helper · Home filter/badge/cold seed", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k56-home-unread-row-and-cold-seed-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K56");
    expect(design).toContain("unreadCount");
    expect(design).toContain("Cold seed");
    expect(design).toContain("cold-seed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/conversation-has-unread.ts"),
      "utf8",
    );
    expect(helper).toContain("conversationHasUnread");
    expect(helper).toContain("conversationUnreadBadgeCount");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("conversationHasUnread");
    expect(home).toContain("conversationUnreadBadgeCount");
    expect(home).toContain("K56 — cold seed empty");
    expect(home).not.toMatch(
      /useState<ReadonlyArray<string>>\(\(\) => \(\s*listUnreadConversations/,
    );
    expect(home).not.toContain("@/app/features");
  });
});
