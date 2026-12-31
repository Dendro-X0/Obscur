import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R186 remaster Continuity M6 report copy", () => {
  it("pins design · Soft L3 / live multi-device sync invent not claimed", () => {
    const design = readText(
      "specs/backend/r186-remaster-continuity-m6-report-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r186-remaster-continuity-m6-report-copy.md");
    expect(design).toContain("continuity-m6-report-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-m6-report-copy");
  });

  it("wires M6 report copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-m6-report-copy");
    expect(door).toContain("backfillReport.conversationCount");
    expect(door).toContain("copyMessagePlaintext(");
    expect(door).not.toContain("@/app/features");
  });
});
