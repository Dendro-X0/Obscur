import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R205 remaster Quarantine list count copy", () => {
  it("pins design · Soft L3 invent / wire self-send invent not claimed", () => {
    const design = readText(
      "specs/backend/r205-remaster-quarantine-list-count-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r205-remaster-quarantine-list-count-copy.md");
    expect(design).toContain("quarantine-list-count-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-list-count-copy");
  });

  it("wires Quarantine list count copy without MainShell dump", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("quarantine-list-count-copy");
    expect(panel).toContain("copyMessagePlaintext(text)");
    expect(panel).not.toContain("@/app/features");
  });
});
