import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR19,
  HUMAN_FIRST_HFR19_CREATE_CTA,
  HUMAN_FIRST_HFR19_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR19_MULTIPARTY_SYNC_PASS_INVENT,
  HUMAN_FIRST_HFR19_NAMED_ASK,
  HUMAN_FIRST_HFR19_OWNER,
  HUMAN_FIRST_HFR19_PASS_INVENT,
  HUMAN_FIRST_HFR19_PROOF_GATE,
  HUMAN_FIRST_HFR19_SCOPES,
  HUMAN_FIRST_HFR19_STAMP,
} from "./human-first-remaster-hfr19";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR19 · Groups room list · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr19-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr19.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("Groups");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr19");
    expect(readText(spec)).toContain("GroupRoomRow");
    expect(HUMAN_FIRST_HFR19).toBe(true);
    expect(HUMAN_FIRST_HFR19_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR19_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR19_MULTIPARTY_SYNC_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR19_NAMED_ASK).toBe("human-first-remaster HFR19");
    expect(HUMAN_FIRST_HFR19_PROOF_GATE).toBe("verify:human-first-remaster-hfr19");
    expect(HUMAN_FIRST_HFR19_OWNER).toContain("GroupRoomRow");
    expect(HUMAN_FIRST_HFR19_STAMP).toBe("hfr19");
    expect(HUMAN_FIRST_HFR19_CREATE_CTA).toBe("New room");
    expect(HUMAN_FIRST_HFR19_SCOPES.map((row) => row.id)).toEqual([
      "rooms",
      "unread",
      "pinned",
      "archived",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr19");
  });

  it("wires room rows · create dialog · scope nav · no PWA dump", () => {
    const row = readText("apps/desktop-ui/src/groups/GroupRoomRow.tsx");
    expect(row).toContain("GroupRoomRowSurface");
    expect(row).not.toContain("@/app/features");
    expect(row).not.toMatch(/\bMainShell\b/);

    const surface = readText("apps/desktop-ui/src/donor/GroupRoomRowSurface.tsx");
    expect(surface).toContain("group-room-row");
    expect(surface).toContain('data-testid="groups-joined-row"');
    expect(surface).toContain("group-room-pill");
    expect(surface).not.toContain("@/app/features");

    const dialog = readText("apps/desktop-ui/src/groups/GroupsCreateRoomDialog.tsx");
    expect(dialog).toContain("groups-create-room-dialog");
    expect(dialog).toContain("groups-create-room-dialog-panel--donor");
    expect(dialog).toContain('data-density="donor-cards"');
    expect(dialog).toContain("Create New Group");
    expect(dialog).toContain('data-testid="groups-create-form"');
    expect(dialog).toContain('data-testid="groups-create-name"');
    expect(dialog).toContain('data-testid="groups-create-submit"');
    expect(dialog).toContain("groups-create-tier-quick");
    expect(dialog).toContain("groups-create-quiet-limits");
    expect(dialog).toContain("groups-create-consent-check");
    expect(dialog).toContain("data-pass-invent");

    const nav = readText("apps/desktop-ui/src/groups/GroupsScopeNav.tsx");
    expect(nav).toContain("groups-scope-nav");
    expect(nav).toContain("`groups-scope-${scope.id}`");

    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("GroupRoomRow");
    expect(door).toContain("GroupsCreateRoomDialog");
    expect(door).toContain("GroupsScopeNav");
    expect(door).toContain("groups-create-open");
    expect(door).toContain("HUMAN_FIRST_HFR19_STAMP");
    expect(door).not.toContain('<form className="auth-form" onSubmit={onCreate} data-testid="groups-create-form">');

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR19");
    expect(css).toContain("group-room-row");
    expect(css).toContain("groups-create-room-dialog");
    expect(css).toContain("groups-create-room-dialog-panel--donor");
    expect(css).toContain("groups-create-hosting-grid");
    expect(css).toContain("groups-create-limits");
    expect(css).toContain("groups-scope-nav");
  });
});
