import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  GROUPS_VISUAL_DONOR_WAVE1,
  GROUPS_VISUAL_DONOR_WAVE1_INVENT_AESTHETIC,
  GROUPS_VISUAL_DONOR_WAVE1_MAIN_SHELL_DUMP,
  GROUPS_VISUAL_DONOR_WAVE1_MULTIPARTY_SYNC_PASS,
  GROUPS_VISUAL_DONOR_WAVE1_NAMED_ASK,
  GROUPS_VISUAL_DONOR_WAVE1_OWNER,
  GROUPS_VISUAL_DONOR_WAVE1_PASS_INVENT,
  GROUPS_VISUAL_DONOR_WAVE1_PROOF_GATE,
  GROUPS_VISUAL_DONOR_WAVE1_SOFT_L3_INVENT,
  GROUPS_VISUAL_DONOR_WAVE1_STAMP,
  GROUPS_VISUAL_DONOR_WAVE1_SURFACES,
} from "./groups-visual-donor-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("groups-visual-donor-wave1 · GroupCard list migrate", () => {
  it("pins design · frontend · invent false", () => {
    const design = "specs/backend/groups-visual-donor-wave1-design-2026-12.md";
    const spec = "docs/frontend-spec-groups-visual-donor-wave1.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GroupCard");
    expect(readText(design)).toContain("L-NO-INVENT-FACE");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:groups-visual-donor-wave1");
    expect(readText(spec)).toContain("GroupRoomRowSurface");
    expect(GROUPS_VISUAL_DONOR_WAVE1).toBe(true);
    expect(GROUPS_VISUAL_DONOR_WAVE1_PASS_INVENT).toBe(false);
    expect(GROUPS_VISUAL_DONOR_WAVE1_MAIN_SHELL_DUMP).toBe(false);
    expect(GROUPS_VISUAL_DONOR_WAVE1_INVENT_AESTHETIC).toBe(false);
    expect(GROUPS_VISUAL_DONOR_WAVE1_MULTIPARTY_SYNC_PASS).toBe(false);
    expect(GROUPS_VISUAL_DONOR_WAVE1_SOFT_L3_INVENT).toBe(false);
    expect(GROUPS_VISUAL_DONOR_WAVE1_NAMED_ASK).toBe("groups-visual-donor-wave1");
    expect(GROUPS_VISUAL_DONOR_WAVE1_PROOF_GATE).toBe("verify:groups-visual-donor-wave1");
    expect(GROUPS_VISUAL_DONOR_WAVE1_OWNER).toContain("GroupRoomRowSurface");
    expect(GROUPS_VISUAL_DONOR_WAVE1_STAMP).toBe("gvd1");
    expect([...GROUPS_VISUAL_DONOR_WAVE1_SURFACES]).toEqual([
      "GroupRoomRowSurface",
      "groups-door--gvd1",
      "groups-joined-list--gvd1",
    ]);
  });

  it("wires GroupCard list density · no features dump", () => {
    const surface = readText("apps/desktop-ui/src/donor/GroupRoomRowSurface.tsx");
    expect(surface).toContain("data-groups-visual-donor=\"wave1\"");
    expect(surface).toContain("groups-joined-row");
    expect(surface).toContain("rounded-2xl");
    expect(surface).toContain("deviceScopeChip");
    expect(surface).toContain("groups-joined-row-device-chip");
    expect(surface).not.toMatch(/from ["']@\/app\/features/);

    const row = readText("apps/desktop-ui/src/groups/GroupRoomRow.tsx");
    expect(row).toContain("GroupRoomRowSurface");
    expect(row).toContain("formatJoinedGroupLabel");
    expect(row).toContain("On device");
    expect(row).not.toMatch(/from ["']@\/app\/features/);

    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-door--gvd1");
    expect(door).toContain("data-groups-visual-donor=\"wave1\"");
    expect(door).toContain("groups-joined-list--gvd1");
    expect(door).toContain("GroupRoomRow");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("groups-door--gvd1");
    expect(css).toContain("groups-joined-list--gvd1");

    const donorIndex = readText("apps/desktop-ui/src/donor/index.ts");
    expect(donorIndex).toContain("GroupRoomRowSurface");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:groups-visual-donor-wave1");
  });
});
