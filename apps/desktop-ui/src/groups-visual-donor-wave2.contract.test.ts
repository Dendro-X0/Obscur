import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  GROUPS_VISUAL_DONOR_WAVE2,
  GROUPS_VISUAL_DONOR_WAVE2_INVENT_AESTHETIC,
  GROUPS_VISUAL_DONOR_WAVE2_MAIN_SHELL_DUMP,
  GROUPS_VISUAL_DONOR_WAVE2_MULTIPARTY_SYNC_PASS,
  GROUPS_VISUAL_DONOR_WAVE2_NAMED_ASK,
  GROUPS_VISUAL_DONOR_WAVE2_OWNER,
  GROUPS_VISUAL_DONOR_WAVE2_PASS_INVENT,
  GROUPS_VISUAL_DONOR_WAVE2_PROOF_GATE,
  GROUPS_VISUAL_DONOR_WAVE2_SOFT_L3_INVENT,
  GROUPS_VISUAL_DONOR_WAVE2_STAMP,
  GROUPS_VISUAL_DONOR_WAVE2_SURFACES,
} from "./groups-visual-donor-wave2";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("groups-visual-donor-wave2 · directory chrome deepen", () => {
  it("pins design · frontend · invent false", () => {
    const design = "specs/backend/groups-visual-donor-wave2-design-2026-12.md";
    const spec = "docs/frontend-spec-groups-visual-donor-wave2.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GroupsDirectoryChromeSurface");
    expect(readText(design)).toContain("L-NO-INVENT-FACE");
    expect(readText(spec)).toContain("verify:groups-visual-donor-wave2");
    expect(GROUPS_VISUAL_DONOR_WAVE2).toBe(true);
    expect(GROUPS_VISUAL_DONOR_WAVE2_PASS_INVENT).toBe(false);
    expect(GROUPS_VISUAL_DONOR_WAVE2_MAIN_SHELL_DUMP).toBe(false);
    expect(GROUPS_VISUAL_DONOR_WAVE2_INVENT_AESTHETIC).toBe(false);
    expect(GROUPS_VISUAL_DONOR_WAVE2_MULTIPARTY_SYNC_PASS).toBe(false);
    expect(GROUPS_VISUAL_DONOR_WAVE2_SOFT_L3_INVENT).toBe(false);
    expect(GROUPS_VISUAL_DONOR_WAVE2_NAMED_ASK).toBe("groups-visual-donor-wave2");
    expect(GROUPS_VISUAL_DONOR_WAVE2_PROOF_GATE).toBe("verify:groups-visual-donor-wave2");
    expect(GROUPS_VISUAL_DONOR_WAVE2_OWNER).toContain("GroupsDirectoryChromeSurface");
    expect(GROUPS_VISUAL_DONOR_WAVE2_STAMP).toBe("gvd2");
    expect([...GROUPS_VISUAL_DONOR_WAVE2_SURFACES]).toEqual([
      "GroupsDirectoryChromeSurface",
      "groups-door--gvd2",
      "groups-scope-nav--gvd2",
    ]);
  });

  it("wires directory chrome · denser scopes · no features dump", () => {
    const chrome = readText("apps/desktop-ui/src/donor/GroupsDirectoryChromeSurface.tsx");
    expect(chrome).toContain("data-groups-visual-donor=\"wave2\"");
    expect(chrome).toContain("groups-directory-chrome");
    expect(chrome).toContain("groups-joined-filter");
    expect(chrome).toContain("min-h-[min(56vh,36rem)]");
    expect(chrome).not.toMatch(/from ["']@\/app\/features/);

    const nav = readText("apps/desktop-ui/src/groups/GroupsScopeNav.tsx");
    expect(nav).toContain("groups-scope-nav--gvd2");
    expect(nav).toContain("data-groups-visual-donor=\"wave2\"");

    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-door--gvd2");
    expect(door).toContain("GroupsDirectoryChromeSurface");
    expect(door).toContain("data-groups-visual-donor=\"wave2\"");
    expect(door).toContain("GroupsScopeNav");
    expect(door).toContain("GroupsProductHeader");
    expect(door).toContain("GroupsSummaryStrip");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("groups-door--gvd2");
    expect(css).toContain("groups-scope-nav--gvd2");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:groups-visual-donor-wave2");
  });
});
