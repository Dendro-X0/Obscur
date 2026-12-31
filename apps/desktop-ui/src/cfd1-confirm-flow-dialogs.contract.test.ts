/**
 * CFD1 / T7 — RemasterConfirmDialog on Settings wipe + Groups leave.
 * Soft L3 invent not claimed · Pass invent false · MainShell dump false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { CONFIRM_FLOW_DIALOGS_WAVE1_STAMP } from "./cfd1-confirm-flow-dialogs";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("CFD1 confirm / flow dialog densify (T7)", () => {
  it("stamps cfd1 · wires RemasterConfirmDialog · no MainShell dump", () => {
    expect(CONFIRM_FLOW_DIALOGS_WAVE1_STAMP).toBe("cfd1");
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/shell/RemasterConfirmDialog.tsx",
    ))).toBe(true);

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("RemasterConfirmDialog");
    expect(settings).toContain("settings-profile-wipe-confirm-dialog");
    expect(settings).toContain('data-obscur-visual="cfd1"');
    expect(settings).not.toContain("settings-wipe-confirm");
    expect(settings).not.toMatch(/from ["']@\/app\/features/);

    const groups = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(groups).toContain("RemasterConfirmDialog");
    expect(groups).toContain('contentTestId="groups-leave-confirm"');
    expect(groups).toContain('contentTestId="groups-clear-thread-confirm"');
    expect(groups).toContain("groups-leave-confirm-honesty");
    expect(groups).toContain("cfd1");
    expect(groups).not.toContain("pt-quarantine-confirm");
    expect(groups).not.toMatch(/from ["']@\/app\/features/);
  });
});
