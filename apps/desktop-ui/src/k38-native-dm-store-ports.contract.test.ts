/**
 * K38 / #2101 — remaster native DM store ports · HostEnginePort only.
 * Soft L3 invent not claimed · Tor Verified not claimed · ≠ MainShell.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K38 native DM store ports", () => {
  it("pins design · remaster ports use K37 builders · no PWA dm-kernel", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k38-native-dm-store-ports-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K38");
    expect(design).toContain("HostEnginePort");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/native-dm-store-ports.ts"),
      "utf8",
    );
    expect(ports).toContain("buildDmInsertMessageRequest");
    expect(ports).toContain("buildDmUpsertConversationRequest");
    expect(ports).toContain("buildDmListConversationsRequest");
    expect(ports).toContain("buildDmGetThreadRequest");
    expect(ports).not.toContain("@/app/features");
    expect(ports).not.toContain("dm-kernel");
    expect(ports).not.toContain("MessagingProvider");

    const dmEngine = readFileSync(
      join(REPO_ROOT, "packages/obscur-dm-engine/src/dm-engine.ts"),
      "utf8",
    );
    expect(dmEngine).toContain("insertDmMessage");
    expect(dmEngine).toContain("upsertDmConversation");
    expect(dmEngine).toContain("buildDmInsertMessageRequest");
  });
});
