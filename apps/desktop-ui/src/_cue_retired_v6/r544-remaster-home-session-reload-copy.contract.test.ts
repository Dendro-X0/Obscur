import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R544 remaster Home session reload copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r544-remaster-home-session-reload-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r544-remaster-home-session-reload-copy.md");
    expect(design).toContain("home-session-reload-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("home-session-reload-copy");
  });

  it("wires home-session-reload-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/PrivateHomeSessionDoor.tsx");
    expect(door).toContain("home-session-reload-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
