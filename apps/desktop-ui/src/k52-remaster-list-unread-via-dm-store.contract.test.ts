/**
 * K52 / #2115 — PrivateTrustHomePorts.listUnreadConversationIds via DmStore.
 * Soft L3 invent not claimed · Tor Verified not claimed · push invent not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K52 remaster listUnread via DmStore", () => {
  it("pins design · ports + native dmStore list + home merge refresh", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k52-remaster-list-unread-via-dm-store-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K52");
    expect(design).toContain("listUnreadConversationIds");
    expect(design).toContain("DmStore");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/ports.ts"),
      "utf8",
    );
    expect(ports).toContain("listUnreadConversationIds");

    const native = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(native).toContain("listUnreadConversationIds");
    expect(native).toContain("listUnreadConversationIdsFromDmStore");
    expect(native).toContain("dmStore.listConversations");
    expect(native).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("refreshUnreadIds");
    expect(home).toContain("listUnreadConversationIds");

    // K52 helper retained; K54 Home refresh no longer merges local ∪ ports.
    const mergeHelper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/list-unread-from-dm-store.ts"),
      "utf8",
    );
    expect(mergeHelper).toContain("mergeUnreadConversationIds");
  });
});
