/**
 * CMP1 — Community manage comfort residual densify.
 * Soft L3 invent not claimed · multiparty sync Pass false · Pass invent false · MainShell dump false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { COMMUNITY_MANAGE_POLISH_WAVE1_STAMP } from "./community-manage-polish-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("CMP1 Community manage residual densify", () => {
  it("stamps cmp1 · wires manage + roster · EmptyState · invent laundry demoted", () => {
    expect(COMMUNITY_MANAGE_POLISH_WAVE1_STAMP).toBe("cmp1");

    const manage = readText("apps/desktop-ui/src/groups/CommunityManageDoor.tsx");
    expect(manage).toContain("COMMUNITY_MANAGE_POLISH_WAVE1_STAMP");
    expect(manage).toContain("community-manage--cmp1");
    expect(manage).toContain("EmptyState");
    expect(manage).toContain("No open proposals");
    expect(manage).toContain('data-lab-soak-panel="true"');
    expect(manage).toContain("Close");
    expect(manage).not.toMatch(/from ["']@\/app\/features/);
    // Stranger face: invent laundry not in visible muted ledes for avatar/discovery
    expect(manage).toMatch(/sr-only[\s\S]*Avatar sync Pass not claimed/);
    expect(manage).toMatch(/sr-only[\s\S]*Discovery directory Pass not claimed/);

    const roster = readText("apps/desktop-ui/src/groups/GroupsMembershipPanel.tsx");
    expect(roster).toContain("COMMUNITY_MANAGE_POLISH_WAVE1_STAMP");
    expect(roster).toContain("groups-membership-panel--cmp1");
    expect(roster).toContain("EmptyState");
    expect(roster).toMatch(/sr-only[\s\S]*groups-roster-honesty|groups-roster-honesty[\s\S]*sr-only/);
    expect(roster).not.toMatch(/from ["']@\/app\/features/);
  });

  it("pins CMP1 CSS · semantic active nav · hairline safety · no #fff bleach", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"))).toBe(true);
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".community-manage--cmp1");
    expect(css).toContain(".community-manage--cmp1 .community-manage-nav-item[data-active=\"true\"]");
    expect(css).toContain(".community-manage--cmp1 .community-manage-safety-row");
    expect(css).toContain("var(--foreground)");
    expect(css).not.toMatch(
      /\.community-manage--cmp1\s*\{[^}]*background:\s*#fff/s,
    );
    expect(css).not.toMatch(
      /\.community-manage--cmp1 \.community-manage-nav-item\[data-active="true"\]\s*\{[^}]*color:\s*white/s,
    );
  });
});
