import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("S3 Groups / community · design companion", () => {
  it("design is Active or Landed · slices · external gate · MLS closed", () => {
    const design = readText("specs/backend/s3-groups-community-design-2026-11.md");
    const spec = readText("docs/frontend-spec-s3-groups-community.md");
    expect(design).toMatch(/\*\*Active \(design\)\*\*|\*\*Landed \(L1\)\*\*/);
    expect(design).not.toContain("Active=false");
    expect(design).toContain("S3a");
    expect(design).toContain("S3b");
    expect(design).toContain("S3c");
    expect(design).toContain("S3d");
    expect(design).toContain("S3e");
    expect(design).toContain("JoinedGroupsPorts");
    expect(design).toContain("verify:s3-design");
    expect(design).toContain("viable-with-constraints");
    expect(design).toContain("MLS");
    expect(design).toContain("PAUSED silo");
    expect(design).toContain("RFC 9420");
    expect(design).toContain("RFC 9750");
    expect(spec).toContain("GroupsDoor");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("JoinedGroupsPorts + GroupsDoor own local rooms — no MainShell import", () => {
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(ports).toContain("listJoined");
    expect(ports).toContain("createJoined");
    expect(ports).toContain("listMessages");
    expect(ports).toContain("sendMessage");
    expect(ports).toContain("listMembers");
    expect(ports).toContain("inviteMember");
    expect(ports).toContain("removeMember");
    expect(ports).toContain("leaveJoined");
    expect(ports).toContain("renameJoined");
    expect(ports).toContain("clearLocalThread");
    expect(ports).toContain("deleteLocalMessage");
    expect(door).toContain("groups-roster-honesty");
    expect(door).toContain("multiparty sync Pass not claimed");
    expect(door).not.toMatch(/from ["']@\/app\/features/);
  });

  it("package verify:s3-design wires contract", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:s3-design\"");
    expect(uiPkg).toContain("s3-groups-community-design.contract.test.ts");
  });
});
