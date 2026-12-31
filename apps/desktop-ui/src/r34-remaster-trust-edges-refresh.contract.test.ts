import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R34 remaster Trust edges refresh", () => {
  it("pins design · Soft L3 Fixed / invent CRM from DMs not claimed", () => {
    const design = readText(
      "specs/backend/r34-remaster-trust-edges-refresh-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r34-remaster-trust-edges-refresh.md");
    expect(design).toContain("Refresh");
    expect(design).toContain("not claimed");
    expect(design).toContain("listEdges");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("trust-edges-refresh");
  });

  it("wires refresh without PWA dump or Soft L3 invent", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const engine = readText("apps/desktop/src-tauri/src/commands/engine.rs");
    expect(door).toContain("trust-edges-refresh");
    expect(door).toContain("listEdges");
    expect(door).toContain("≠ Soft L3 invent");
    expect(door).not.toContain("@/app/features");
    expect(engine).toContain("listRelationshipEdges");
  });
});
