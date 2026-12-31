/**
 * K48 / #2111 — subtract dead listPrivateTrustMessagesViaHost (D2).
 * Soft L3 invent not claimed · Tor Verified not claimed · CRM list stays.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K48 subtract dead listPrivateTrustMessagesViaHost", () => {
  it("pins design · package home-list CRM only · no parallel dm.getThread hop", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k48-subtract-dead-list-private-trust-messages-via-host-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K48");
    expect(design).toContain("listPrivateTrustMessagesViaHost");
    expect(design).toContain("DmStorePorts");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const homeList = readFileSync(
      join(REPO_ROOT, "packages/obscur-private-trust-engine/src/private-trust-home-list.ts"),
      "utf8",
    );
    expect(homeList).toContain("listPrivateTrustConversationsViaHost");
    expect(homeList).toContain("relationship_edge");
    expect(homeList).not.toContain("listPrivateTrustMessagesViaHost");
    expect(homeList).not.toContain("mapDmThreadRowToMessageSummary");
    expect(homeList).not.toContain("buildDmGetThreadRequest");
    expect(homeList).not.toContain("PrivateTrustMessageSummary");

    const barrel = readFileSync(
      join(REPO_ROOT, "packages/obscur-private-trust-engine/src/index.ts"),
      "utf8",
    );
    expect(barrel).toContain("listPrivateTrustConversationsViaHost");
    expect(barrel).not.toContain("listPrivateTrustMessagesViaHost");
    expect(barrel).not.toContain("mapDmThreadRowToMessageSummary");
    expect(barrel).not.toContain("PrivateTrustMessageSummary");

    const native = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(native).toContain("dmStore.getThread");
    expect(native).not.toContain("listPrivateTrustMessagesViaHost");
  });
});
