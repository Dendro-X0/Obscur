import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR3 · Settings/Trust/Continuity doors · ≠ Pass invent", () => {
  it("design + frontend spec", () => {
    const design = "specs/backend/human-first-remaster-hfr3-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr3.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("HFR3");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr3");
    expect(readText(spec)).toContain("ContinuityLiveRestoreL3ReadinessPanel");
  });

  it("Trust + Continuity headers/empty/summary human · hfr3 stamp", () => {
    const trustHeader = readText("apps/desktop-ui/src/trust/TrustProductHeader.tsx");
    expect(trustHeader).toContain('data-obscur-visual="hfr3"');
    expect(trustHeader).toContain("Messages never invent contacts");
    expect(trustHeader).not.toContain("relationship_edge");
    const contHeader = readText("apps/desktop-ui/src/continuity/ContinuityProductHeader.tsx");
    expect(contHeader).toContain('data-obscur-visual="hfr3"');
    expect(contHeader).toContain("Continuity Pass not claimed");
    expect(contHeader).toContain("Export, restore, and link devices");
    const trustEmpty = readText("apps/desktop-ui/src/trust/TrustEmptyState.tsx");
    expect(trustEmpty).toContain("No contacts yet");
    expect(trustEmpty).toMatch(/trust-empty-honesty[\s\S]*data-lab-soak-panel="true"/);
    const contEmpty = readText("apps/desktop-ui/src/continuity/ContinuityEmptyState.tsx");
    expect(contEmpty).toContain("No backup on this device yet");
    expect(contEmpty).toMatch(/continuity-empty-honesty[\s\S]*data-lab-soak-panel="true"/);
    const trustSum = readText("apps/desktop-ui/src/trust/TrustSummaryStrip.tsx");
    expect(trustSum).toContain("Invite, accept, mute, and block stay on this device");
    expect(trustSum).not.toContain("Soft L3 invent not claimed");
  });

  it("Settings human headers · invent footer + M4b panel lab-soak · Continuity sub", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("Your display name and profiles for this window.");
    expect(door).toContain("Choose how this device reaches the network.");
    expect(door).toContain("Wipe local data and manage quarantined files on this device.");
    expect(door).toContain("Prefer hide read receipts (this device only)");
    expect(door).toMatch(/settings-honesty[\s\S]*data-lab-soak-panel="true"/);
    expect(door).not.toMatch(/from ["']@\/app\/features/);
    const header = readText("apps/desktop-ui/src/settings/SettingsSectionProductHeader.tsx");
    expect(header).toContain('data-obscur-visual="hfr3"');
    const m4b = readText("apps/desktop-ui/src/continuity/ContinuityLiveRestoreL3ReadinessPanel.tsx");
    expect(m4b).toContain('data-lab-soak-panel="true"');
    const cont = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(cont).toContain("unlock does not restore");
    expect(cont).not.toContain("linked-device registry ≠ live sync · ≠ Continuity Pass");
  });

  it("verify wired", () => {
    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr3\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr3.contract.test.ts",
    );
  });
});
