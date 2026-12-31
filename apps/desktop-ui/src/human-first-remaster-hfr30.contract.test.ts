import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR30,
  HUMAN_FIRST_HFR30_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR30_NAMED_ASK,
  HUMAN_FIRST_HFR30_OWNER,
  HUMAN_FIRST_HFR30_PASS_INVENT,
  HUMAN_FIRST_HFR30_PROOF_GATE,
  HUMAN_FIRST_HFR30_STAMP,
  HUMAN_FIRST_HFR30_SURFACES,
} from "./human-first-remaster-hfr30";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR30 · Settings Identity UX · ≠ MainShell dump", () => {
  it("pins design · frontend · invent false · ladder", () => {
    const design = "specs/backend/human-first-remaster-hfr30-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr30.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("Identity");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr30");
    expect(HUMAN_FIRST_HFR30).toBe(true);
    expect(HUMAN_FIRST_HFR30_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR30_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR30_NAMED_ASK).toBe("human-first-remaster HFR30");
    expect(HUMAN_FIRST_HFR30_PROOF_GATE).toBe("verify:human-first-remaster-hfr30");
    expect(HUMAN_FIRST_HFR30_OWNER).toContain("SettingsIdentityCard");
    expect(HUMAN_FIRST_HFR30_STAMP).toBe("hfr30");
    expect([...HUMAN_FIRST_HFR30_SURFACES]).toEqual([
      "settings-section--hfr30",
      "settings-identity-card--hfr30",
      "profiles-manage--hfr30",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr30");
  });

  it("wires dirty Save · inline create · toolbar Refresh · no PWA dump", () => {
    const card = readText("apps/desktop-ui/src/settings/SettingsIdentityCard.tsx");
    expect(card).toContain("savedDisplayName");
    expect(card).toContain("disabled={!dirty}");
    expect(card).toContain("HUMAN_FIRST_HFR30_STAMP");
    expect(card).not.toContain("@/app/features");

    const profiles = readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx");
    expect(profiles).toContain("profiles-manage-toolbar");
    expect(profiles).toContain("profiles-manage-refresh");
    expect(profiles).toContain("HUMAN_FIRST_HFR30_STAMP");
    expect(profiles).toContain('variant="ghost"');
    expect(profiles).not.toContain("@/app/features");

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-section--hfr30");
    expect(door).toContain("savedDisplayName");
    expect(door).toContain("HUMAN_FIRST_HFR30_STAMP");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR30");
    expect(css).toContain("profiles-manage-toolbar");
    expect(css).toContain("profiles-manage-create");
    expect(css).toContain("flex-wrap: nowrap");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:human-first-remaster-hfr30");
  });
});
