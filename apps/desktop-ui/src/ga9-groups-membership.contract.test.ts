import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  classifyGa9MembershipReadiness,
  GA9,
  GA9_DEPTH_OWED,
  GA9_ENV_ASK,
  GA9_GA_CLAIMABLE,
  GA9_MAIN_SHELL_DUMP,
  GA9_MEMBERSHIP_CLAIMABLE,
  GA9_MULTIPARTY_SYNC_PASS_INVENT,
  GA9_NAMED_ASK,
  GA9_OWNER,
  GA9_PASS_INVENT,
  GA9_PASS_STAMP,
  GA9_PROOF_GATE,
  GA9_PWA_GROUPS_DUMP,
  GA9_STAMP,
  GA9_SURFACES,
  GA9_THIN_FACES_RETAINED,
  GA9B_FACES_LANDED,
  GA9B_STAMP,
  GA9C_FACES_LANDED,
  GA9C_STAMP,
} from "./ga9-groups-membership";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA9 · Groups membership · GA9c Pass · gaClaimable false", () => {
  it("pins design · frontend · GA9c stamp · faces landed", () => {
    const design = "specs/backend/ga9-groups-membership-design-2026-12.md";
    const spec = "docs/frontend-spec-ga9-groups-membership.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GA9c");
    expect(readText(spec)).toContain("verify:ga9");
    expect(GA9).toBe(true);
    expect(GA9_PASS_INVENT).toBe(false);
    expect(GA9_MEMBERSHIP_CLAIMABLE).toBe(true);
    expect(GA9_MULTIPARTY_SYNC_PASS_INVENT).toBe(false);
    expect(GA9_MAIN_SHELL_DUMP).toBe(false);
    expect(GA9_PWA_GROUPS_DUMP).toBe(false);
    expect(GA9_GA_CLAIMABLE).toBe(false);
    expect(GA9_ENV_ASK).toBe(false);
    expect(GA9_NAMED_ASK).toBe("GA9 Groups membership");
    expect(GA9_PROOF_GATE).toBe("verify:ga9");
    expect(GA9_OWNER).toContain("GroupsDoor");
    expect(GA9_STAMP).toBe("ga9");
    expect(GA9B_STAMP).toBe("ga9b");
    expect(GA9C_STAMP).toBe("ga9c");
    expect(GA9_PASS_STAMP).toBe("ga9c");
    expect(GA9_THIN_FACES_RETAINED).toContain("groups inviteMember form");
    expect(GA9B_FACES_LANDED).toContain("groups/GroupsMembershipPanel");
    expect(GA9C_FACES_LANDED).toContain("GA9_MEMBERSHIP_CLAIMABLE stamp");
    expect(GA9_DEPTH_OWED).toEqual([]);
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/groups/GroupsMembershipPanel.tsx"))).toBe(true);
    expect(readText("apps/desktop-ui/src/groups/GroupsDoor.tsx")).toContain("GroupsMembershipPanel");
    expect(readText("apps/desktop-ui/src/groups/GroupsDoor.tsx")).toContain("groups-conference-lab");
    expect(readText("apps/desktop-ui/src/groups/GroupsDoor.tsx")).toContain("groups-leave-confirm-honesty");
    expect([...GA9_SURFACES]).toEqual([
      "ga9-groups-membership",
      "GroupsDoor",
      "GroupsMembershipPanel",
      "GA9_MEMBERSHIP_CLAIMABLE",
    ]);
  });

  it("readiness Ready + membershipClaimable true when faces up · gaClaimable false", () => {
    const thinOnly = classifyGa9MembershipReadiness({
      thinFacesPresent: true,
      strangerMembershipReady: false,
    });
    expect(thinOnly.classification).toBe("Blocked");
    expect(thinOnly.membershipClaimable).toBe(false);

    const ready = classifyGa9MembershipReadiness({
      thinFacesPresent: true,
      strangerMembershipReady: true,
    });
    expect(ready.classification).toBe("Ready");
    expect(ready.membershipClaimable).toBe(true);
    expect(ready.detail).toContain("GA9c");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga9");
    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA9");
  });
});
