/**
 * K44 / #2107 — PrivateTrustHomePorts.markConversationRead wired (native→kernel).
 * Soft L3 invent not claimed · Tor Verified not claimed · ≠ MainShell · localStorage not deleted.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K44 wire mark conversation read ports", () => {
  it("pins design · home ports + native DmStore + PrivateTrustHome call", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k44-wire-mark-conversation-read-ports-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K44");
    expect(design).toContain("markConversationRead");
    expect(design).toContain("DmStorePorts");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/ports.ts"),
      "utf8",
    );
    expect(ports).toContain("markConversationRead");

    const native = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(native).toContain("markConversationRead");
    expect(native).toContain("dmStore.markConversationRead");
    expect(native).not.toContain("@/app/features");
    expect(native).not.toContain("MessagingProvider");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("markConversationRead");
    expect(home).toContain("ports.markConversationRead");
  });
});
