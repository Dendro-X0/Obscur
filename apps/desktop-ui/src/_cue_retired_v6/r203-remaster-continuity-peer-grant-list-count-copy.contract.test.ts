import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R203 remaster Continuity peer-grant list count copy", () => {
  it("pins design · Continuity invent / peer grant invent not claimed", () => {
    const design = readText(
      "specs/backend/r203-remaster-continuity-peer-grant-list-count-copy-design-2026-11.md",
    );
    const spec = readText(
      "docs/frontend-spec-r203-remaster-continuity-peer-grant-list-count-copy.md",
    );
    expect(design).toContain("continuity-peer-grant-list-count-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-peer-grant-list-count-copy");
  });

  it("wires Continuity peer-grant list count copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-peer-grant-list-count-copy");
    expect(door).toContain("copyMessagePlaintext(text)");
    expect(door).not.toContain("@/app/features");
  });
});
