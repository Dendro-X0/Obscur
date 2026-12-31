import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR9,
  HUMAN_FIRST_HFR9_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR9_NAMED_ASK,
  HUMAN_FIRST_HFR9_OWNER,
  HUMAN_FIRST_HFR9_PASS_INVENT,
  HUMAN_FIRST_HFR9_PROOF_GATE,
  HUMAN_FIRST_HFR9_SETTINGS_LEDE,
  HUMAN_FIRST_HFR9_SHELL_TITLES,
} from "./human-first-remaster-hfr9";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR9 · human product visual reclaim · ≠ MainShell dump", () => {
  it("pins design · frontend · identity laws", () => {
    const design = "specs/backend/human-first-remaster-hfr9-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr9.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("human private-chat product");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr9");
    expect(readText(spec)).toContain("shell-nav-rail");
    expect(HUMAN_FIRST_HFR9).toBe(true);
    expect(HUMAN_FIRST_HFR9_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR9_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR9_NAMED_ASK).toBe("human-first-remaster HFR9");
    expect(HUMAN_FIRST_HFR9_PROOF_GATE).toBe("verify:human-first-remaster-hfr9");
    expect(HUMAN_FIRST_HFR9_OWNER).toContain("PrivateTrustHome");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr9");
  });

  it("wires icon rail · context header · human Settings lede", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("HUMAN_FIRST_HFR9_SHELL_TITLES");
    expect(home).toContain("HUMAN_FIRST_HFR9_SHELL_LEDES");
    expect(home).toContain("ShellNavIcon");
    expect(home).toContain('data-hfr9-shell="true"');
    expect(home).toContain("props.demoFace !== true");
    expect(home).not.toMatch(/from ["']@\/app\/features/);

    const rail = readText("apps/desktop-ui/src/donor/ProductDoorsRail.tsx");
    expect(rail).toContain("ShellNavIcon");
    expect(rail).toContain('data-obscur-visual={variant === "shell" ? "hfr9" : "v6"}');

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("HUMAN_FIRST_HFR9_SETTINGS_LEDE");
    expect(settings).not.toContain("Lab and operator tools stay hidden");
    expect(HUMAN_FIRST_HFR9_SETTINGS_LEDE).toBe(
      "Identity, privacy, and network for this device.",
    );
    expect(HUMAN_FIRST_HFR9_SHELL_TITLES.settings).toBe("Settings");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR9");
    expect(css).toContain("shell-nav-rail-btn");
  });

  it("checkpoint · verify wired · checklist", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-human-first-remaster-hfr9.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("Pass invent false");
    expect(ck).toContain("MainShell dump false");

    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr9\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr9.contract.test.ts",
    );
    expect(
      readText("docs/assets/demo/human-first-remaster-2026-12/presenter-checklist.md"),
    ).toContain("HFR9");
  });
});
