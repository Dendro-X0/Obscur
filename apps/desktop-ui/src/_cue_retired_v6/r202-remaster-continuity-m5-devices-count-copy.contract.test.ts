import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R202 remaster Continuity M5 devices count copy", () => {
  it("pins design · Continuity invent / live sync invent not claimed", () => {
    const design = readText(
      "specs/backend/r202-remaster-continuity-m5-devices-count-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r202-remaster-continuity-m5-devices-count-copy.md");
    expect(design).toContain("continuity-m5-devices-count-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-m5-devices-count-copy");
  });

  it("wires Continuity M5 devices count copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-m5-devices-count-copy");
    expect(door).toContain("copyMessagePlaintext(text)");
    expect(door).not.toContain("@/app/features");
  });
});
