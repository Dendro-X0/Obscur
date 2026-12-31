import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R749 remaster Groups thread copy plaintext copy copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r749-remaster-groups-thread-copy-plaintext-copy-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r749-remaster-groups-thread-copy-plaintext-copy-copy.md");
    expect(design).toContain("groups-thread-copy-plaintext-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-thread-copy-plaintext-copy-copy");
  });

  it("wires groups-thread-copy-plaintext-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-thread-copy-plaintext-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
