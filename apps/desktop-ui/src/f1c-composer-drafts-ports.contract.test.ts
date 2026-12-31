import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("F1c composer drafts ports", () => {
  it("pins design · Soft L3 invent not claimed · ≠ draft sync Pass", () => {
    const design = readText(
      "specs/backend/f1c-composer-drafts-ports-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-f1c-composer-drafts-ports.md");
    expect(design).toContain("setComposerDraft");
    expect(design).toContain("ProductSignalsPorts");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/draft sync\s*\*\*Pass\*\*/);
    expect(spec).toContain("setComposerDraft");
    expect(spec).toContain("listComposerDraftIds");
  });

  it("wires ports · lab · native · Home helpers without MainShell", () => {
    const ports = readText("apps/desktop-ui/src/product-signals/ports.ts");
    const lab = readText("apps/desktop-ui/src/product-signals/lab-product-signals-ports.ts");
    const native = readText(
      "apps/desktop-ui/src/product-signals/native-product-signals-ports.ts",
    );
    const helpers = readText("apps/desktop-ui/src/private-trust/composer-draft-ports.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(ports).toContain("setComposerDraft");
    expect(ports).toContain("getComposerDraft");
    expect(ports).toContain("clearAllComposerDrafts");
    expect(lab).toContain("setComposerDraft");
    expect(lab).toContain("drafts");
    expect(native).toContain("setComposerDraft");
    expect(native).toContain("writeComposerDraft");
    expect(helpers).toContain("persistComposerDraftViaPorts");
    expect(helpers).toContain("listComposerDraftIdsViaPorts");
    expect(home).toContain("persistComposerDraftViaPorts");
    expect(home).toContain("loadComposerDraftViaPorts");
    expect(home).toContain("clearComposerDraftViaPorts");
    expect(home).toContain("listComposerDraftIdsViaPorts");
    expect(home).not.toContain("writeComposerDraft(");
    expect(home).not.toContain("readComposerDraft(");
    expect(home).not.toContain("@/app/features");
  });
});
