/**
 * K55 / #2118 — enrich CRM home list from DmStore (membership stays CRM).
 * Soft L3 invent not claimed · Tor Verified not claimed · push invent not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K55 enrich CRM list from DmStore", () => {
  it("pins design · helper · native enrich · home unreadCount prefers row", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k55-enrich-crm-list-from-dm-store-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K55");
    expect(design).toContain("enrich");
    expect(design).toContain("≠ replace CRM");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const helper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/enrich-crm-list-from-dm-store.ts"),
      "utf8",
    );
    expect(helper).toContain("enrichCrmConversationsFromDmStore");
    expect(helper).toContain("unreadCount");

    const native = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(native).toContain("enrichCrmConversationsFromDmStore");
    expect(native).toContain("listPrivateTrustConversationsViaHost");
    expect(native).toContain("dmStore.listConversations");
    expect(native).not.toContain("@/app/features");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("row.unreadCount");
  });
});
