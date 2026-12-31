import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR23,
  HUMAN_FIRST_HFR23_CONTINUITY_PASS_INVENT,
  HUMAN_FIRST_HFR23_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR23_MOAT_INVENT,
  HUMAN_FIRST_HFR23_NAMED_ASK,
  HUMAN_FIRST_HFR23_OWNER,
  HUMAN_FIRST_HFR23_PANEL_MAX_WIDTH,
  HUMAN_FIRST_HFR23_PASS_INVENT,
  HUMAN_FIRST_HFR23_PROOF_GATE,
  HUMAN_FIRST_HFR23_STAMP,
  HUMAN_FIRST_HFR23_SURFACES,
} from "./human-first-remaster-hfr23";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR23 · Settings v0 reclaim · ≠ MainShell dump", () => {
  it("pins design · frontend · v0 prompt · Pass invent false", () => {
    const design = "specs/backend/human-first-remaster-hfr23-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr23.md";
    const prompt = "docs/v0-prompt-settings-hfr23.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, prompt))).toBe(true);
    expect(readText(design)).toContain("Settings");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr23");
    expect(readText(spec)).toContain("40rem");
    expect(readText(prompt)).toContain("Basic | Advanced");
    expect(readText(prompt).toLowerCase()).toContain("tor");
    expect(HUMAN_FIRST_HFR23).toBe(true);
    expect(HUMAN_FIRST_HFR23_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR23_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR23_MOAT_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR23_CONTINUITY_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR23_NAMED_ASK).toBe("human-first-remaster HFR23");
    expect(HUMAN_FIRST_HFR23_PROOF_GATE).toBe("verify:human-first-remaster-hfr23");
    expect(HUMAN_FIRST_HFR23_OWNER).toContain("SettingsDoor");
    expect(HUMAN_FIRST_HFR23_STAMP).toBe("hfr23");
    expect(HUMAN_FIRST_HFR23_PANEL_MAX_WIDTH).toBe("40rem");
    expect([...HUMAN_FIRST_HFR23_SURFACES]).toEqual([
      "settings-section-card",
      "settings-action-dock",
      "settings-segmented",
      "settings-identity",
      "settings-privacy",
      "settings-tor",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr23");
  });

  it("wires shell · Identity · Privacy · Tor · no PWA dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("HUMAN_FIRST_HFR23_STAMP");
    expect(door).toContain("settings-section--hfr23");
    expect(door).toContain("SettingsSegmentedControl");
    expect(door).toContain("settings-privacy-receipts-card");
    expect(door).toContain("toast.success");
    expect(door).not.toContain("@/app/features");

    const card = readText("apps/desktop-ui/src/settings/SettingsIdentityCard.tsx");
    expect(card).toContain("data-lab-soak-panel");
    expect(card).toContain("SettingsActionDock");
    expect(card).toContain("settings-identity-completeness");

    const profiles = readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx");
    expect(profiles).toContain("DropdownMenu");
    expect(profiles).toContain("profiles-manage-row-menu");
    expect(profiles).not.toContain("@/app/features");

    const tor = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    expect(tor).toContain("tor-advanced-stack");
    expect(tor).toContain("SettingsSegmentedControl");
    expect(tor).toContain("data-lab-soak-panel");
    expect(tor).toContain("tor-basic-explain-card");
    expect(tor).not.toContain("@/app/features");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR23");
    expect(css).toContain("settings-section-card");
    expect(css).toContain("settings-segmented");
    expect(css).toContain("max-width: 40rem");

    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("RemasterToastHost");
    expect(app).not.toContain("@/app/features");

    const master = readText("design-system/MASTER.md");
    expect(master).toContain("HFR23");

    const prompt = readText("docs/v0-prompt-settings-hfr23.md");
    expect(prompt.toLowerCase()).toContain("ack");
  });
});
