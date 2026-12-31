import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R176 remaster Trust invite plaintext copy", () => {
  it("pins design · Soft L3 / Continuity / invent contacts from messages not claimed", () => {
    const design = readText(
      "specs/backend/r176-remaster-trust-invite-plaintext-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r176-remaster-trust-invite-plaintext-copy.md");
    expect(design).toContain("trust-invite-plaintext-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("trust-invite-plaintext-copy");
  });

  it("wires invite plaintext copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("trust-invite-plaintext-copy");
    expect(door).toContain("copyMessagePlaintext(lastInvitePlaintext)");
    expect(door).not.toContain("@/app/features");
  });
});
