import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R200 remaster Soft L3 exclusive relay copy", () => {
  it("pins design · Soft L3 invent / hung-dial invent not claimed", () => {
    const design = readText(
      "specs/backend/r200-remaster-soft-l3-exclusive-relay-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r200-remaster-soft-l3-exclusive-relay-copy.md");
    expect(design).toContain("soft-l3-exclusive-relay-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("soft-l3-exclusive-relay-copy");
  });

  it("wires Soft L3 exclusive relay copy without MainShell dump", () => {
    const panel = readText("apps/desktop-ui/src/trust/SoftL3ExclusivePanel.tsx");
    expect(panel).toContain("soft-l3-exclusive-relay-copy");
    expect(panel).toContain("copyMessagePlaintext(relayUrl)");
    expect(panel).not.toContain("@/app/features");
  });
});
