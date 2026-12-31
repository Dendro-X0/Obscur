/**
 * B5w — ProductSignals wired into PrivateTrustHome.
 * Sync Pass / Tor Verified not claimed · delivered invent refused.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("B5w ProductSignals PrivateTrustHome wire", () => {
  it("pins design · non-claims", () => {
    const design = readText(
      "specs/backend/b5w-product-signals-private-trust-home-wire-design-2026-11.md",
    );
    expect(design).toContain("B5w");
    expect(design).toContain("productSignalsPorts");
    expect(design).toContain("wipePeerLocalThread");
    expect(design).not.toMatch(/typing sync\s*\*\*Pass\*\*/i);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
  });

  it("wires App resolve · Home prop · typing/presence/wipe · no delivered invent on send", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("resolveDesktopUiProductSignalsPorts");
    expect(app).toContain("productSignalsPorts={resolvedProductSignals.ports}");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("productSignalsPorts?: ProductSignalsPorts");
    expect(home).toContain("setTyping");
    expect(home).toContain("setPresence");
    expect(home).toContain("wipePeerLocalThread");
    expect(home).toContain("getPresence");
    expect(home).not.toContain("markDeliveredWithPeerReceipt");
    expect(home).not.toContain("@/app/features");
  });
});
