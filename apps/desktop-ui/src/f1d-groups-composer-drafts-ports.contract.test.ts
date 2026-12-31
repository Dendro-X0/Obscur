import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("F1d Groups composer drafts ports", () => {
  it("pins design · Soft L3 invent not claimed · ≠ multiparty sync Pass", () => {
    const design = readText(
      "specs/backend/f1d-groups-composer-drafts-ports-design-2026-12.md",
    );
    const spec = readText("docs/frontend-spec-f1d-groups-composer-drafts-ports.md");
    expect(design).toContain("setGroupComposerDraft");
    expect(design).toContain("JoinedGroupsPorts");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/multiparty sync\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/draft sync\s*\*\*Pass\*\*/);
    expect(spec).toContain("setGroupComposerDraft");
    expect(spec).toContain("listGroupComposerDraftIds");
  });

  it("wires ports · lab · native · GroupsDoor helpers without MainShell", () => {
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    const lab = readText("apps/desktop-ui/src/groups/lab-joined-groups-ports.ts");
    const native = readText("apps/desktop-ui/src/groups/native-joined-groups-ports.ts");
    const linked = readText("apps/desktop-ui/src/groups/linked-lab-joined-groups.ts");
    const helpers = readText("apps/desktop-ui/src/groups/group-composer-draft-ports.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(ports).toContain("setGroupComposerDraft");
    expect(ports).toContain("getGroupComposerDraft");
    expect(ports).toContain("clearAllGroupComposerDrafts");
    expect(lab).toContain("setGroupComposerDraft");
    expect(lab).toContain("drafts");
    expect(native).toContain("setGroupComposerDraft");
    expect(native).toContain("writeGroupComposerDraft");
    expect(linked).toContain("setGroupComposerDraft");
    expect(helpers).toContain("persistGroupComposerDraftViaPorts");
    expect(helpers).toContain("listGroupComposerDraftIdsViaPorts");
    expect(door).toContain("persistGroupComposerDraftViaPorts");
    expect(door).toContain("loadGroupComposerDraftViaPorts");
    expect(door).toContain("clearGroupComposerDraftViaPorts");
    expect(door).toContain("listGroupComposerDraftIdsViaPorts");
    expect(door).not.toContain("writeGroupComposerDraft(");
    expect(door).not.toContain("readGroupComposerDraft(");
    expect(door).not.toContain("@/app/features");
  });
});
