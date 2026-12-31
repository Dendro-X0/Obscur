import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R482 remaster Groups joined refresh copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r482-remaster-groups-joined-refresh-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r482-remaster-groups-joined-refresh-copy.md");
    expect(design).toContain("groups-joined-refresh-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/video usable invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-joined-refresh-copy");
  });

  it("wires groups-joined-refresh-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-joined-refresh-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
