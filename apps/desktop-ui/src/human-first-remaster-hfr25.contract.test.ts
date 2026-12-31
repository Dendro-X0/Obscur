import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR25,
  HUMAN_FIRST_HFR25_CONTINUITY_PASS_INVENT,
  HUMAN_FIRST_HFR25_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR25_NAMED_ASK,
  HUMAN_FIRST_HFR25_OLM_PASS_INVENT,
  HUMAN_FIRST_HFR25_OWNER,
  HUMAN_FIRST_HFR25_PASS_INVENT,
  HUMAN_FIRST_HFR25_PROOF_GATE,
  HUMAN_FIRST_HFR25_SOFT_L3_INVENT,
  HUMAN_FIRST_HFR25_STAMP,
  HUMAN_FIRST_HFR25_SURFACES,
} from "./human-first-remaster-hfr25";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR25 · Settings residual reclaim · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false", () => {
    const design = "specs/backend/human-first-remaster-hfr25-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr25.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("Settings residual");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr25");
    expect(HUMAN_FIRST_HFR25).toBe(true);
    expect(HUMAN_FIRST_HFR25_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR25_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR25_CONTINUITY_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR25_SOFT_L3_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR25_OLM_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR25_NAMED_ASK).toBe("human-first-remaster HFR25");
    expect(HUMAN_FIRST_HFR25_PROOF_GATE).toBe("verify:human-first-remaster-hfr25");
    expect(HUMAN_FIRST_HFR25_OWNER).toContain("SettingsDoor");
    expect(HUMAN_FIRST_HFR25_STAMP).toBe("hfr25");
    expect([...HUMAN_FIRST_HFR25_SURFACES]).toEqual([
      "settings-home",
      "settings-matrix",
      "settings-network",
      "settings-search",
      "settings-data",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr25");
  });

  it("wires Home · Matrix · Network · Search · Data human face · lab soak · no PWA dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("HUMAN_FIRST_HFR25_STAMP");
    expect(door).toContain("settings-section-private-home");
    expect(door).toContain("settings-section-matrix");
    expect(door).toContain("settings-section-network");
    expect(door).toContain("settings-section-search");
    expect(door).toContain("settings-section-data");
    expect(door).toContain("settings-network-lab-soak");
    expect(door).toContain("data-lab-soak-panel");
    expect(door).toContain("SettingsSegmentedControl");
    expect(door).not.toContain("@/app/features");

    const matrix = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(matrix).toContain("matrix-session-lede");
    expect(matrix).toContain('data-lab-soak-panel="true"');
    expect(matrix).toContain("Matrix promote cleartext Pass");
    expect(matrix).toContain("Sign in (password · dual-device path)");
    expect(matrix).not.toContain("@/app/features");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateHomeSessionDoor.tsx");
    expect(home).toContain("settings-section-card");
    expect(home).toContain("data-lab-soak-panel");

    const network = readText("apps/desktop-ui/src/settings/NetworkSectionSummary.tsx");
    expect(network).toContain("network-section-summary-lede");
    expect(network).toContain("≠ live mesh");

    const push = readText("apps/desktop-ui/src/settings/PushNotificationsPanel.tsx");
    expect(push).toContain("Push notifications");
    expect(push).toContain("push delivery Pass not claimed");
    expect(push).toContain("data-lab-soak-panel");
  });
});
