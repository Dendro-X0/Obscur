import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  COMMUNITY_FACES_WAVE2,
  COMMUNITY_FACES_WAVE2_LIVE_INVITE_WIRE,
  COMMUNITY_FACES_WAVE2_MAIN_SHELL_DUMP,
  COMMUNITY_FACES_WAVE2_MULTIPARTY_SYNC_PASS,
  COMMUNITY_FACES_WAVE2_NAMED_ASK,
  COMMUNITY_FACES_WAVE2_OWNER,
  COMMUNITY_FACES_WAVE2_PASS_INVENT,
  COMMUNITY_FACES_WAVE2_PROOF_GATE,
  COMMUNITY_FACES_WAVE2_PUSH_DELIVERY_PASS,
  COMMUNITY_FACES_WAVE2_ROTATE_KEY_PASS,
  COMMUNITY_FACES_WAVE2_SOFT_L3_INVENT,
  COMMUNITY_FACES_WAVE2_STAMP,
  COMMUNITY_FACES_WAVE2_SURFACES,
} from "./community-faces-wave2";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("community faces Wave 2 · local Safety ops", () => {
  it("pins design · frontend · honesty", () => {
    const design = "specs/backend/community-faces-wave2-design-2026-12.md";
    const spec = "docs/frontend-spec-community-faces-wave2.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-NO-INVENT-PASS");
    expect(readText(design)).toContain("setGroupMuted");
    expect(readText(spec)).toContain("verify:community-faces-wave2");
    expect(readText(spec)).toContain("community-manage-purge");
    expect(COMMUNITY_FACES_WAVE2).toBe(true);
    expect(COMMUNITY_FACES_WAVE2_PASS_INVENT).toBe(false);
    expect(COMMUNITY_FACES_WAVE2_MULTIPARTY_SYNC_PASS).toBe(false);
    expect(COMMUNITY_FACES_WAVE2_LIVE_INVITE_WIRE).toBe(false);
    expect(COMMUNITY_FACES_WAVE2_ROTATE_KEY_PASS).toBe(false);
    expect(COMMUNITY_FACES_WAVE2_PUSH_DELIVERY_PASS).toBe(false);
    expect(COMMUNITY_FACES_WAVE2_SOFT_L3_INVENT).toBe(false);
    expect(COMMUNITY_FACES_WAVE2_MAIN_SHELL_DUMP).toBe(false);
    expect(COMMUNITY_FACES_WAVE2_NAMED_ASK).toBe("community faces Wave 2");
    expect(COMMUNITY_FACES_WAVE2_PROOF_GATE).toBe("verify:community-faces-wave2");
    expect(COMMUNITY_FACES_WAVE2_OWNER).toContain("CommunityManageDoor");
    expect(COMMUNITY_FACES_WAVE2_STAMP).toBe("cfw2");
    expect(COMMUNITY_FACES_WAVE2_SURFACES).toEqual([
      "community-manage-notifications",
      "community-manage-share",
      "community-manage-export",
      "community-manage-purge",
    ]);
  });

  it("wires Manage Safety ops · no features dump", () => {
    const manage = readText("apps/desktop-ui/src/groups/CommunityManageDoor.tsx");
    expect(manage).toContain("community-manage--cfw2");
    expect(manage).toContain("community-manage-notifications-toggle");
    expect(manage).toContain("community-manage-share");
    expect(manage).toContain("community-manage-export");
    expect(manage).toContain("community-manage-purge");
    expect(manage).toContain("Rotate");
    expect(manage).toMatch(/Rotate[\s\S]*disabled/);
    expect(manage).not.toMatch(/from ["']@\/app\/features/);

    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("onCommunityShareInvite");
    expect(door).toContain("onCommunityExportBackup");
    expect(door).toContain("onCommunityPurgeLocal");
    expect(door).toContain("setGroupMuted");
    expect(door).toContain("leaveJoined");
    expect(door).toContain("notificationsEnabled=");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("community-manage-main-header-actions");
  });
});
