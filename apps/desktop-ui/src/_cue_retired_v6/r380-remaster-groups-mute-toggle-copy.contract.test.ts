import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R380 remaster Groups mute toggle copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r380-remaster-groups-mute-toggle-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r380-remaster-groups-mute-toggle-copy.md");
    expect(design).toContain("groups-mute-toggle-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-mute-toggle-copy");
  });

  it("wires groups-mute-toggle-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-mute-toggle-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
