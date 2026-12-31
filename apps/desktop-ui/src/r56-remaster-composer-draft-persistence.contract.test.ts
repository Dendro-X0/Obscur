import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R56 remaster composer draft persistence", () => {
  it("pins design · Soft L3 / Continuity invent not claimed", () => {
    const design = readText(
      "specs/backend/r56-remaster-composer-draft-persistence-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r56-remaster-composer-draft-persistence.md");
    expect(design).toContain("writeComposerDraft");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Continuity Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("composer-draft");
  });

  it("wires composer drafts without MainShell dump", () => {
    const module = readText("apps/desktop-ui/src/private-trust/composer-drafts.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(module).toContain("COMPOSER_DRAFTS_STORAGE_PREFIX");
    expect(module).toContain("readComposerDraft");
    expect(module).toContain("writeComposerDraft");
    expect(module).toContain("clearComposerDraft");
    expect(module).toContain("≠ Soft L3 invent");
    expect(home).toContain("writeComposerDraft");
    expect(home).toContain("clearComposerDraft");
    expect(home).toContain("readComposerDraft");
    expect(home).not.toContain("@/app/features");
  });
});
