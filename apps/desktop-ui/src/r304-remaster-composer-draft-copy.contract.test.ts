import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R304 remaster Composer draft copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r304-remaster-composer-draft-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r304-remaster-composer-draft-copy.md");
    expect(design).toContain("composer-draft-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("composer-draft-copy");
  });

  it("wires composer-draft-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx");
    expect(door).toContain("composer-draft-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
