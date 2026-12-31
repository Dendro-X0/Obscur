import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR14,
  HUMAN_FIRST_HFR14_CONTINUITY_HONESTY,
  HUMAN_FIRST_HFR14_FILES_HONESTY,
  HUMAN_FIRST_HFR14_GROUPS_HONESTY,
  HUMAN_FIRST_HFR14_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR14_NAMED_ASK,
  HUMAN_FIRST_HFR14_OWNER,
  HUMAN_FIRST_HFR14_PASS_INVENT,
  HUMAN_FIRST_HFR14_PROOF_GATE,
  HUMAN_FIRST_HFR14_STAMP,
} from "./human-first-remaster-hfr14";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR14 · doors stranger face · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr14-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr14.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("doors stranger human face");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr14");
    expect(readText(spec)).toContain("data-door-duplicate-header");
    expect(HUMAN_FIRST_HFR14).toBe(true);
    expect(HUMAN_FIRST_HFR14_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR14_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR14_NAMED_ASK).toBe("human-first-remaster HFR14");
    expect(HUMAN_FIRST_HFR14_PROOF_GATE).toBe("verify:human-first-remaster-hfr14");
    expect(HUMAN_FIRST_HFR14_OWNER).toContain("GroupsProductHeader");
    expect(HUMAN_FIRST_HFR14_STAMP).toBe("hfr14");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr14");
  });

  it("wires human ProductHeaders · soak invent · hide duplicate titles · no MainShell", () => {
    const groupsHeader = readText("apps/desktop-ui/src/groups/GroupsProductHeader.tsx");
    expect(groupsHeader).toContain("HUMAN_FIRST_HFR14_GROUPS_HONESTY");
    expect(groupsHeader).toContain("groups-product-header-honesty");

    const filesHeader = readText("apps/desktop-ui/src/storage/FilesProductHeader.tsx");
    expect(filesHeader).toContain("HUMAN_FIRST_HFR14_FILES_HONESTY");
    expect(filesHeader).toContain("files.honesty");
    expect(filesHeader).toContain("files-product-header-honesty");

    const continuityHeader = readText(
      "apps/desktop-ui/src/continuity/ContinuityProductHeader.tsx",
    );
    expect(continuityHeader).toContain("HUMAN_FIRST_HFR14_CONTINUITY_HONESTY");
    expect(continuityHeader).toContain("continuity-product-header-honesty");

    expect(HUMAN_FIRST_HFR14_GROUPS_HONESTY).toContain("Private-trust rooms");
    expect(HUMAN_FIRST_HFR14_GROUPS_HONESTY).not.toContain("Soft L3");
    expect(HUMAN_FIRST_HFR14_FILES_HONESTY).toContain("Sandboxed files");
    expect(HUMAN_FIRST_HFR14_FILES_HONESTY).not.toContain("Soft L3");
    expect(HUMAN_FIRST_HFR14_CONTINUITY_HONESTY).toContain("Export, restore");
    expect(HUMAN_FIRST_HFR14_CONTINUITY_HONESTY).not.toContain("Pass not claimed");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR14");
    expect(css).toContain('[data-demo-face="true"] [data-door-duplicate-header="true"]');
    expect(css).toContain('[data-demo-face="true"] .continuity-tiers');

    const groupsDoor = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(groupsDoor).toContain('data-door-duplicate-header="true"');
    expect(groupsDoor).toContain('data-lab-soak-panel="true"');

    const trustDoor = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(trustDoor).toContain('data-door-duplicate-header="true"');
    expect(trustDoor).toContain('data-lab-soak-panel="true"');

    const storageDoor = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(storageDoor).toContain('data-door-duplicate-header="true"');
    expect(storageDoor).toContain('data-lab-soak-panel="true"');

    const continuityDoor = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(continuityDoor).toContain('data-door-duplicate-header="true"');
    expect(continuityDoor).toContain('data-lab-soak-panel="true"');

    const groupsStrip = readText("apps/desktop-ui/src/groups/GroupsSummaryStrip.tsx");
    expect(groupsStrip).toContain("groups-summary-strip-invent");
    expect(groupsStrip).toContain('data-lab-soak-panel="true"');

    const filesStrip = readText("apps/desktop-ui/src/storage/FilesSummaryStrip.tsx");
    expect(filesStrip).toContain("files-summary-strip-invent");
    expect(filesStrip).toContain('data-lab-soak-panel="true"');

    const profilesManage = readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx");
    expect(profilesManage).toContain("profiles-manage-invent");
    expect(profilesManage).toContain('data-lab-soak-panel="true"');
    expect(profilesManage).toContain(" · ");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("HUMAN_FIRST_HFR14_STAMP");
    expect(home).toContain("data-hfr14=");
    expect(home).not.toMatch(/from ["']@\/app\/features/);
  });

  it("checkpoint · verify wired · checklist", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-human-first-remaster-hfr14.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("Pass invent false");
    expect(ck).toContain("MainShell");

    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr14\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr14.contract.test.ts",
    );
    expect(
      readText("docs/assets/demo/human-first-remaster-2026-12/presenter-checklist.md"),
    ).toContain("HFR14");
  });
});
