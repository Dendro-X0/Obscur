import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  S3_DUAL_PEER_SOAK_PATH,
  S3_NATIVE_ROSTER_SOAK_PATH,
  S3_VISUAL_STAMP,
} from "./groups/s3-groups-budgets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("S3 Groups / community · Landed L1 wire matrix", () => {
  it("design marks Landed · slices · soak paths · MLS closed", () => {
    const design = readText("specs/backend/s3-groups-community-design-2026-11.md");
    expect(design).toContain("Landed");
    expect(design).toContain("S3a");
    expect(design).toContain("S3e");
    expect(design).toContain("verify:s3-groups");
    expect(design).toContain("JoinedGroupsPorts");
    expect(design).toContain("PAUSED silo");
    expect(design).toContain("MLS");
    expect(design).toMatch(/≠ .*invent|invent not claimed|multiparty sync/);
    expect(design).toContain(S3_DUAL_PEER_SOAK_PATH);
    expect(design).toContain(S3_NATIVE_ROSTER_SOAK_PATH);
  });

  it("S3a joined list · filter · empty · create · honesty", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-joined-filter");
    expect(door).toContain("createJoined");
    expect(door).toContain("GroupsEmptyState");
    expect(door).toContain("GroupsSummaryStrip");
    expect(door).toContain("local private-trust room");
    expect(door).not.toMatch(/from ["']@\/app\/features/);
  });

  it("S3b thread · send local · ≠ delivered invent", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    expect(door).toContain("sendMessage");
    expect(door).toContain("listMessages");
    expect(door).toContain("≠ delivered invent");
    expect(ports).toContain("sendMessage");
    expect(ports).toContain("listMessages");
  });

  it("S3c local roster · invite/remove · honesty", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    expect(door).toContain("inviteMember");
    expect(door).toContain("removeMember");
    expect(door).toContain("groups-roster-honesty");
    expect(door).toContain("listMembers");
    expect(ports).toContain('role: "self" | "invited"');
    expect(ports).toContain("self row refused");
  });

  it("S3d leave · rename · clear · delete local", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    expect(door).toContain("leaveJoined");
    expect(door).toContain("renameJoined");
    expect(door).toContain("clearLocalThread");
    expect(door).toContain("deleteLocalMessage");
    expect(ports).toContain("leaveJoined");
    expect(ports).toContain("renameJoined");
    expect(ports).toContain("clearLocalThread");
    expect(ports).toContain("deleteLocalMessage");
  });

  it("S3e stamp + package verify + soak artifacts exist", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    const dual = readText(S3_DUAL_PEER_SOAK_PATH);
    const native = readText(S3_NATIVE_ROSTER_SOAK_PATH);
    expect(door).toContain(`data-obscur-visual={S3_VISUAL_STAMP}`);
    expect(S3_VISUAL_STAMP).toBe("s3");
    expect(rootPkg).toContain("\"verify:s3-groups\"");
    expect(uiPkg).toContain("s3-groups-community.contract.test.ts");
    expect(dual).toMatch(/createJoined|alice|bob/i);
    expect(native).toMatch(/inviteMember|leaveJoined|listMembers/);
  });
});
