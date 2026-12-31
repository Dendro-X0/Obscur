import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R38 remaster Matrix session refresh", () => {
  it("pins design · live-HS Pass / Olm not claimed", () => {
    const design = readText(
      "specs/backend/r38-remaster-matrix-session-refresh-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r38-remaster-matrix-session-refresh.md");
    expect(design).toContain("Refresh");
    expect(design).toContain("not claimed");
    expect(design).toContain("getSession");
    expect(design).not.toMatch(/live-HS\s*\*\*Pass\*\*/);
    expect(spec).toContain("matrix-session-refresh");
  });

  it("wires refresh without PWA dump or Olm invent", () => {
    const door = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(door).toContain("matrix-session-refresh");
    expect(door).toContain("refreshSessionFace");
    expect(door).toContain("getSession");
    expect(door).toContain("≠ Olm");
    expect(door).toContain("≠ live-HS Pass");
    expect(door).not.toContain("@/app/features");
  });
});
