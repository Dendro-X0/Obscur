/**
 * K49 / #2112 — PrivateTrustHomePorts.persistT3Inbound wired (native→package helper).
 * Soft L3 invent not claimed · Tor Verified not claimed · live home Pass not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K49 wire persistT3Inbound remaster face", () => {
  it("pins design · ports + native package helper + lab stub", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k49-wire-persist-t3-inbound-remaster-face-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K49");
    expect(design).toContain("persistT3Inbound");
    expect(design).toContain("PrivateTrustHomePorts");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live home.*\*\*Pass\*\*/);

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/ports.ts"),
      "utf8",
    );
    expect(ports).toContain("persistT3Inbound");

    const native = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(native).toContain("persistT3Inbound");
    expect(native).toContain("persistT3InboundViaHost");
    expect(native).not.toContain("@/app/features");
    expect(native).not.toContain("MessagingProvider");

    const lab = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/lab-private-trust-ports.ts"),
      "utf8",
    );
    expect(lab).toContain("persistT3Inbound");
    expect(lab).toContain("direction: \"in\"");
  });
});
