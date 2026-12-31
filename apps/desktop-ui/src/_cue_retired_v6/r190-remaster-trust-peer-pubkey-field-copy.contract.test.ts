import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R190 remaster Trust peer pubkey field copy", () => {
  it("pins design · Soft L3 / Continuity / invent contacts from messages not claimed", () => {
    const design = readText(
      "specs/backend/r190-remaster-trust-peer-pubkey-field-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r190-remaster-trust-peer-pubkey-field-copy.md");
    expect(design).toContain("trust-peer-pubkey-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("trust-peer-pubkey-copy");
  });

  it("wires Trust peer pubkey field copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("trust-peer-pubkey-copy");
    expect(door).toContain("copyText(peerPubkey)");
    expect(door).not.toContain("@/app/features");
  });
});
