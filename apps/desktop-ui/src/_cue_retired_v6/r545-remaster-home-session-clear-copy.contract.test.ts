import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R545 remaster Home session clear copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r545-remaster-home-session-clear-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r545-remaster-home-session-clear-copy.md");
    expect(design).toContain("home-session-clear-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("home-session-clear-copy");
  });

  it("wires home-session-clear-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/PrivateHomeSessionDoor.tsx");
    expect(door).toContain("home-session-clear-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
