import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R187 remaster Continuity peer grant recipient copy", () => {
  it("pins design · Soft L3 / live multi-device sync / peer grant invent not claimed", () => {
    const design = readText(
      "specs/backend/r187-remaster-continuity-peer-grant-recipient-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r187-remaster-continuity-peer-grant-recipient-copy.md");
    expect(design).toContain("continuity-peer-grant-recipient-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-peer-grant-recipient-copy");
  });

  it("wires peer grant recipient copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-peer-grant-recipient-copy");
    expect(door).toContain("copyMessagePlaintext(grantRecipient)");
    expect(door).not.toContain("@/app/features");
  });
});
