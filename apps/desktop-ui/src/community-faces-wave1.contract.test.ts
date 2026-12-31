import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  COMMUNITY_FACES_WAVE1,
  COMMUNITY_FACES_WAVE1_LIVE_INVITE_WIRE,
  COMMUNITY_FACES_WAVE1_MAIN_SHELL_DUMP,
  COMMUNITY_FACES_WAVE1_MULTIPARTY_SYNC_PASS,
  COMMUNITY_FACES_WAVE1_NAMED_ASK,
  COMMUNITY_FACES_WAVE1_OWNER,
  COMMUNITY_FACES_WAVE1_PASS_INVENT,
  COMMUNITY_FACES_WAVE1_PROOF_GATE,
  COMMUNITY_FACES_WAVE1_SOFT_L3_INVENT,
  COMMUNITY_FACES_WAVE1_STAMP,
  COMMUNITY_FACES_WAVE1_SURFACES,
  COMMUNITY_MANAGE_SECTIONS,
} from "./community-faces-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("community faces Wave 1 · home · manage · invite · leave", () => {
  it("pins design · frontend · honesty", () => {
    const design = "specs/backend/community-faces-wave1-design-2026-12.md";
    const spec = "docs/frontend-spec-community-faces-wave1.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-NO-INVENT-PASS");
    expect(readText(design)).toContain("Community home");
    expect(readText(spec)).toContain("verify:community-faces-wave1");
    expect(readText(spec)).toContain("community-home--cfw1");
    expect(COMMUNITY_FACES_WAVE1).toBe(true);
    expect(COMMUNITY_FACES_WAVE1_PASS_INVENT).toBe(false);
    expect(COMMUNITY_FACES_WAVE1_MULTIPARTY_SYNC_PASS).toBe(false);
    expect(COMMUNITY_FACES_WAVE1_LIVE_INVITE_WIRE).toBe(false);
    expect(COMMUNITY_FACES_WAVE1_SOFT_L3_INVENT).toBe(false);
    expect(COMMUNITY_FACES_WAVE1_MAIN_SHELL_DUMP).toBe(false);
    expect(COMMUNITY_FACES_WAVE1_NAMED_ASK).toBe("community faces Wave 1");
    expect(COMMUNITY_FACES_WAVE1_PROOF_GATE).toBe("verify:community-faces-wave1");
    expect(COMMUNITY_FACES_WAVE1_OWNER).toContain("CommunityHomePanel");
    expect(COMMUNITY_FACES_WAVE1_STAMP).toBe("cfw1");
    expect(COMMUNITY_FACES_WAVE1_SURFACES).toContain("community-home--cfw1");
    expect(COMMUNITY_FACES_WAVE1_SURFACES).toContain("community-manage--cfw1");
    expect(COMMUNITY_FACES_WAVE1_SURFACES).toContain("community-invite-connections");
    expect(COMMUNITY_FACES_WAVE1_SURFACES).toContain("community-leave--cfw1");
    expect(COMMUNITY_MANAGE_SECTIONS.map((row) => row.id)).toEqual([
      "general",
      "participants",
      "governance",
      "safety",
    ]);
  });

  it("wires GroupsDoor community faces · trustPorts · no features dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("CommunityHomePanel");
    expect(door).toContain("CommunityManageDoor");
    expect(door).toContain("CommunityInviteConnectionsDialog");
    expect(door).toContain("CommunityLeavePanel");
    expect(door).toContain("communityFace");
    expect(door).toContain("trustPorts");
    expect(door).toContain('setCommunityFace("home")');
    expect(door).toContain("onMuteLocal={onToggleMute}");
    expect(door).toContain("onShare={onCommunityShareInvite}");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const home = readText("apps/desktop-ui/src/groups/CommunityHomePanel.tsx");
    expect(home).toContain("community-home--cfw1");
    expect(home).toContain("community-home--seamless");
    expect(home).toContain('data-density="seamless-profile"');
    expect(home).toContain("Enter Community Chat");
    expect(home).toContain("community-enter-chat");
    expect(home).toContain("community-enter-chat-hint");
    expect(home).toContain("community-manage-open");
    expect(home).toContain("community-home-secondary-actions");
    expect(home).toContain("community-personal-list");
    expect(home).toContain("community-home-flow");
    expect(home).toContain("members on this device");
    expect(home).toContain("data-pass-invent");
    expect(home).not.toMatch(/from ["']@\/app\/features/);

    const manage = readText("apps/desktop-ui/src/groups/CommunityManageDoor.tsx");
    expect(manage).toContain("community-manage--cfw1");
    expect(manage).toContain("community-manage--donor");
    expect(manage).toContain("community-manage-participants");
    expect(manage).toContain("community-manage-safety");
    expect(manage).toContain("community-manage-governance-empty");
    expect(manage).toContain("community-manage-mode");
    expect(manage).toContain("GroupsMembershipPanel");
    expect(manage).not.toMatch(/from ["']@\/app\/features/);

    const invite = readText("apps/desktop-ui/src/groups/CommunityInviteConnectionsDialog.tsx");
    expect(invite).toContain("community-invite-connections");
    expect(invite).toContain("community-invite-panel--donor");
    expect(invite).toContain("inviteMember");
    expect(invite).toContain("listEdges");
    expect(invite).toContain("waiting for Accept");
    expect(invite).toContain("Soft L3 invent not claimed");
    expect(invite).toContain("≠ multiparty sync Pass");
    expect(invite).not.toMatch(/from ["']@\/app\/features/);

    const leave = readText("apps/desktop-ui/src/groups/CommunityLeavePanel.tsx");
    expect(leave).toContain("community-leave--cfw1");
    expect(leave).toContain("leaveJoined");
    expect(leave).toContain("community-leave-steps");
    expect(leave).not.toMatch(/from ["']@\/app\/features/);

    const privateTrust = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(privateTrust).toContain("trustPorts: props.trustPorts");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("community-home--cfw1");
    expect(css).toContain("community-home--donor");
    expect(css).toContain("community-home-personal-row");
    expect(css).toContain("community-manage-panel");
    expect(css).toContain("community-manage-safety-row");
    expect(css).toContain("community-manage-discovery-card");
    expect(css).toContain("community-invite-overlay");
    expect(css).toContain("community-invite-hero-icon");
    expect(css).toContain("community-leave-step");
  });
});
