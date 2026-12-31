import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR24,
  HUMAN_FIRST_HFR24_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR24_MULTIPARTY_SYNC_INVENT,
  HUMAN_FIRST_HFR24_NAMED_ASK,
  HUMAN_FIRST_HFR24_OWNER,
  HUMAN_FIRST_HFR24_PASS_INVENT,
  HUMAN_FIRST_HFR24_PROOF_GATE,
  HUMAN_FIRST_HFR24_STAMP,
} from "./human-first-remaster-hfr24";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR24 · Groups further polish · ≠ multiparty sync invent", () => {
  it("pins design · frontend · v0 prompt · Pass invent false", () => {
    const design = "specs/backend/human-first-remaster-hfr24-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr24.md";
    const prompt = "docs/v0-prompt-groups-hfr24.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, prompt))).toBe(true);
    expect(readText(design)).toContain("Groups");
    expect(readText(design).toLowerCase()).toContain("multiparty");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr24");
    expect(readText(spec)).toContain("40rem");
    expect(readText(prompt).toLowerCase()).toContain("groups");
    expect(HUMAN_FIRST_HFR24).toBe(true);
    expect(HUMAN_FIRST_HFR24_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR24_MULTIPARTY_SYNC_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR24_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR24_NAMED_ASK).toBe("human-first-remaster HFR24");
    expect(HUMAN_FIRST_HFR24_PROOF_GATE).toBe("verify:human-first-remaster-hfr24");
    expect(HUMAN_FIRST_HFR24_OWNER).toContain("GroupsDoor");
    expect(HUMAN_FIRST_HFR24_STAMP).toBe("hfr24");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr24");
  });

  it("wires Groups product face · empty · footer soak · no PWA dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-door--hfr24");
    expect(door).toContain("groups-product-face");
    expect(door).toContain("HUMAN_FIRST_HFR24_STAMP");
    expect(door).toContain('data-lab-soak-panel="true"');
    expect(door).toContain("groups-honesty-footer");
    expect(door).toContain('variant="ghost"');
    expect(door).not.toContain("@/app/features");
    expect(door).not.toMatch(/\bMainShell\b/);

    const empty = readText("apps/desktop-ui/src/groups/GroupsEmptyState.tsx");
    expect(empty).toContain("groups-empty-actions");
    expect(empty).toContain("HUMAN_FIRST_HFR24_STAMP");
    expect(empty).toContain('t("groups.empty.description")');
    expect(empty).not.toContain("@/app/features");

    const header = readText("apps/desktop-ui/src/groups/GroupsProductHeader.tsx");
    expect(header).toContain("HUMAN_FIRST_HFR24_STAMP");

    const summary = readText("apps/desktop-ui/src/groups/GroupsSummaryStrip.tsx");
    expect(summary).toContain("Private rooms you create stay on this device.");
    expect(summary).toContain("groups-summary-strip-invent");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR24");
    expect(css).toContain("groups-door--hfr24");
    expect(css).toContain("max-width: 40rem");

    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("HUMAN_FIRST_HFR24_STAMP");
    expect(app).not.toContain("@/app/features");

    const theme = readText("apps/desktop-ui/src/shell/remaster-theme.ts");
    expect(theme).toContain("HUMAN_FIRST_HFR24_STAMP");
    expect(theme).not.toMatch(/\bMainShell\b/);

    const master = readText("design-system/MASTER.md");
    expect(master).toContain("HFR24");
  });
});
