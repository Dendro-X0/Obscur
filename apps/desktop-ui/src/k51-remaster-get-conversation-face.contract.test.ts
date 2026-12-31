/**
 * K51 / #2114 — PrivateTrustHomePorts.getConversation via DmStorePorts.
 * Soft L3 invent not claimed · Tor Verified not claimed · CRM ≠ dm.list.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K51 remaster getConversation face", () => {
  it("pins design · ports + native dmStore.getConversation + mapper", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k51-remaster-get-conversation-face-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K51");
    expect(design).toContain("getConversation");
    expect(design).toContain("DmStorePorts");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/ports.ts"),
      "utf8",
    );
    expect(ports).toContain("getConversation");
    expect(ports).toContain("unreadCount?");

    const mapper = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/map-dm-store-to-private-trust.ts"),
      "utf8",
    );
    expect(mapper).toContain("mapDmStoreConversationToPrivateTrustRow");
    expect(mapper).toContain("unreadCount");

    const native = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(native).toContain("getConversation");
    expect(native).toContain("dmStore.getConversation");
    expect(native).toContain("mapDmStoreConversationToPrivateTrustRow");
    expect(native).not.toContain("@/app/features");
  });
});
