import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R52 remaster Groups local rename", () => {
  it("pins design · multiparty rename not claimed", () => {
    const design = readText(
      "specs/backend/r52-remaster-groups-local-rename-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r52-remaster-groups-local-rename.md");
    expect(design).toContain("renameJoined");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/multiparty rename Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-rename-form");
    expect(spec).toContain("groups-rename-input");
    expect(spec).toContain("groups-rename-submit");
  });

  it("wires renameJoined without PWA community dump", () => {
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    const lab = readText("apps/desktop-ui/src/groups/lab-joined-groups-ports.ts");
    const native = readText("apps/desktop-ui/src/groups/native-joined-groups-ports.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(ports).toContain("renameJoined");
    expect(ports).toContain("RenameJoinedGroupParams");
    expect(lab).toContain("renameJoined");
    expect(native).toContain("renameJoined");
    expect(native).toContain("buildWorkspaceUpsertGroupRequest");
    expect(door).toContain("groups-rename-form");
    expect(door).toContain("multiparty rename Pass not claimed");
    expect(door).not.toContain("@/app/features");
  });
});
