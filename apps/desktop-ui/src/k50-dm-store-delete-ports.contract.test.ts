/**
 * K50 / #2113 — DmStorePorts delete + remaster clear/delete wire.
 * Soft L3 invent not claimed · Tor Verified not claimed · peer wipe not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K50 DmStorePorts delete + remaster wire", () => {
  it("pins design · store delete methods · native PT routes through dmStore", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k50-dm-store-delete-ports-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K50");
    expect(design).toContain("deleteMessage");
    expect(design).toContain("DmStorePorts");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/dm-store-ports.ts"),
      "utf8",
    );
    expect(ports).toContain("deleteMessage");
    expect(ports).toContain("deleteMessages");

    const nativeStore = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/native-dm-store-ports.ts"),
      "utf8",
    );
    expect(nativeStore).toContain("buildDmDeleteMessageRequest");
    expect(nativeStore).toContain("buildDmDeleteMessagesRequest");

    const nativePt = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(nativePt).toContain("dmStore.deleteMessages");
    expect(nativePt).toContain("dmStore.deleteMessage");
    expect(nativePt).not.toContain("buildDmDeleteMessageRequest");
    expect(nativePt).not.toContain("buildDmDeleteMessagesRequest");
    expect(nativePt).not.toContain("@/app/features");
  });
});
