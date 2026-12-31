import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R59 remaster Groups composer draft persistence", () => {
  it("pins design · multiparty / Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r59-remaster-groups-composer-draft-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r59-remaster-groups-composer-draft.md");
    expect(design).toContain("writeGroupComposerDraft");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/multiparty sync Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-thread-input");
  });

  it("wires GroupsDoor drafts without MainShell dump", () => {
    const module = readText("apps/desktop-ui/src/groups/group-composer-drafts.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(module).toContain("GROUP_COMPOSER_DRAFTS_STORAGE_PREFIX");
    expect(module).toContain("readGroupComposerDraft");
    expect(module).toContain("writeGroupComposerDraft");
    expect(module).toContain("clearGroupComposerDraft");
    expect(module).toContain("≠ Soft L3 invent");
    expect(door).toContain("writeGroupComposerDraft");
    expect(door).toContain("clearGroupComposerDraft");
    expect(door).toContain("readGroupComposerDraft");
    expect(home).toContain("profileId={props.profileId ?? LAB_AUTH_DOOR_DEFAULTS.profileId}");
    expect(door).not.toContain("@/app/features");
    expect(home).not.toContain("@/app/features");
  });
});
