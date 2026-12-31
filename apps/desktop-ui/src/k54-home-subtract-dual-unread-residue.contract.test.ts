/**
 * K54 / #2117 — Home subtract dual localStorage unread when ports own R/W.
 * Soft L3 invent not claimed · Tor Verified not claimed · push invent not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K54 Home subtract dual unread residue", () => {
  it("pins design · refresh ports-only · home open/toggle/mark-all prefer ports", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k54-home-subtract-dual-unread-residue-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K54");
    expect(design).toContain("ports only");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const refresh = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/refresh-unread-ids.ts"),
      "utf8",
    );
    expect(refresh).toContain("listUnreadConversationIds");
    expect(refresh).not.toContain("mergeUnreadConversationIds");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain('from "./refresh-unread-ids"');
    expect(home).toContain("markConversationUnread");
    // K54 — dual local write after ports mark* must not remain as unconditional path.
    expect(home).not.toMatch(
      /markConversationUnread\?\.\([\s\S]*?setConversationUnread\(\s*settingsProfileId,\s*activeConversationId,\s*nextUnread\s*\)/,
    );
    expect(home).toContain("K54");
    expect(home).not.toContain("@/app/features");
  });
});
