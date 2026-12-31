import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R39 remaster private home session reload", () => {
  it("pins design · Continuity Pass / P4i live not claimed", () => {
    const design = readText(
      "specs/backend/r39-remaster-private-home-session-reload-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r39-remaster-private-home-session-reload.md");
    expect(design).toContain("Reload");
    expect(design).toContain("not claimed");
    expect(design).toContain("readVitePrivateDcSession");
    expect(design).not.toMatch(/Continuity Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("home-session-reload");
  });

  it("wires reload without PWA dump or Continuity invent", () => {
    const door = readText("apps/desktop-ui/src/private-trust/PrivateHomeSessionDoor.tsx");
    expect(door).toContain("home-session-reload");
    expect(door).toContain("reloadFromResidue");
    expect(door).toContain("readVitePrivateDcSession");
    expect(door).toContain("≠ Continuity Pass");
    expect(door).toContain("≠ P4i live");
    expect(door).not.toContain("@/app/features");
  });
});
