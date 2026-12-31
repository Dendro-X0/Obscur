import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR16,
  HUMAN_FIRST_HFR16_IDENTITY_HELPER,
  HUMAN_FIRST_HFR16_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR16_NAMED_ASK,
  HUMAN_FIRST_HFR16_OWNER,
  HUMAN_FIRST_HFR16_PASS_INVENT,
  HUMAN_FIRST_HFR16_PROOF_GATE,
  HUMAN_FIRST_HFR16_STAMP,
} from "./human-first-remaster-hfr16";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR16 · Settings Identity · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr16-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr16.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("Settings Identity visual reclaim");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr16");
    expect(readText(spec)).toContain("SettingsIdentityCard");
    expect(HUMAN_FIRST_HFR16).toBe(true);
    expect(HUMAN_FIRST_HFR16_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR16_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR16_NAMED_ASK).toBe("human-first-remaster HFR16");
    expect(HUMAN_FIRST_HFR16_PROOF_GATE).toBe("verify:human-first-remaster-hfr16");
    expect(HUMAN_FIRST_HFR16_OWNER).toContain("SettingsIdentityCard");
    expect(HUMAN_FIRST_HFR16_STAMP).toBe("hfr16");
    expect(HUMAN_FIRST_HFR16_IDENTITY_HELPER).toContain("Optional");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr16");
  });

  it("wires identity card · completeness · profile rows · no PWA dump", () => {
    const card = readText("apps/desktop-ui/src/settings/SettingsIdentityCard.tsx");
    expect(card).toContain("settings-identity-card");
    expect(card).toContain("settings-identity-completeness");
    expect(card).toContain("settings-identity-avatar");
    expect(card).toContain('data-door-duplicate-header="true"');
    expect(card).not.toContain("@/app/features");
    expect(card).not.toMatch(/\bMainShell\b/);

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("SettingsIdentityCard");
    expect(door).toContain("onProfileCountChange");
    expect(door).not.toContain('className="auth-form" onSubmit={persistIdentity}');

    const profiles = readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx");
    expect(profiles).toContain("profiles-manage-row-avatar");
    expect(profiles).toContain("profiles-manage-active-pill");
    expect(profiles).toContain("HUMAN_FIRST_HFR16_STAMP");
    expect(profiles).toContain('data-lab-soak-panel="true"');

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR16");
    expect(css).toContain("settings-identity-card");
    expect(css).toContain("profiles-manage-active-pill");
  });
});
