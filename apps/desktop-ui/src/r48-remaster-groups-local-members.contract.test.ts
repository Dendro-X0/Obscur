import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R48 remaster Groups local members", () => {
  it("pins design · multiparty Pass not claimed", () => {
    const design = readText(
      "specs/backend/r48-remaster-groups-local-members-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r48-remaster-groups-local-members.md");
    expect(design).toContain("listMembers");
    expect(design).toContain("inviteMember");
    expect(design).toContain("removeMember");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/multiparty Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-invite-submit");
    expect(spec).toContain("groups-members-list");
  });

  it("wires local roster without PWA community dump", () => {
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const lab = readText("apps/desktop-ui/src/groups/lab-joined-groups-ports.ts");
    const native = readText("apps/desktop-ui/src/groups/native-joined-groups-ports.ts");
    expect(ports).toContain("listMembers");
    expect(ports).toContain("inviteMember");
    expect(ports).toContain("removeMember");
    expect(door).toContain("groups-members");
    expect(door).toContain("groups-invite-form");
    expect(door).toContain("multiparty sync Pass not claimed");
    expect(door).not.toContain("@/app/features");
    expect(lab).toContain("inviteMember");
    expect(native).toContain("group-members");
    expect(native).toContain("inviteMember");
    expect(native).not.toContain("@/app/features");
  });
});
