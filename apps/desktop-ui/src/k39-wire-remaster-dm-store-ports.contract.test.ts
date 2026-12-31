/**
 * K39 / #2102 — remaster native face wires createNativeDmStorePorts.
 * Soft L3 invent not claimed · Tor Verified not claimed · ≠ MainShell · CRM list stays.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K39 wire remaster DM store ports", () => {
  it("pins design · native PT ports use DmStorePorts · no listPrivateTrustMessagesViaHost", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k39-wire-remaster-dm-store-ports-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K39");
    expect(design).toContain("createNativeDmStorePorts");
    expect(design).toContain("relationship_edge");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const native = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(native).toContain("createNativeDmStorePorts");
    expect(native).toContain("mapDmStoreMessageToPrivateTrustRow");
    expect(native).toContain("ensurePeerConversation");
    expect(native).toContain("dmStore.getThread");
    expect(native).toContain("dmStore.upsertConversation");
    expect(native).not.toContain("listPrivateTrustMessagesViaHost");
    expect(native).not.toContain("@/app/features");
    expect(native).not.toContain("MessagingProvider");
    expect(native).toContain("listPrivateTrustConversationsViaHost");
  });
});
