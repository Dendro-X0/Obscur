import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR13,
  HUMAN_FIRST_HFR13_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR13_NAMED_ASK,
  HUMAN_FIRST_HFR13_OWNER,
  HUMAN_FIRST_HFR13_PASS_INVENT,
  HUMAN_FIRST_HFR13_PROOF_GATE,
  HUMAN_FIRST_HFR13_STAMP,
} from "./human-first-remaster-hfr13";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR13 · flush edge · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr13-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr13.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("flush");
    expect(readText(design)).toContain("window");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr13");
    expect(readText(spec)).toContain("padding: 0");
    expect(HUMAN_FIRST_HFR13).toBe(true);
    expect(HUMAN_FIRST_HFR13_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR13_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR13_NAMED_ASK).toBe("human-first-remaster HFR13");
    expect(HUMAN_FIRST_HFR13_PROOF_GATE).toBe("verify:human-first-remaster-hfr13");
    expect(HUMAN_FIRST_HFR13_OWNER).toContain("styles.css");
    expect(HUMAN_FIRST_HFR13_STAMP).toBe("hfr13");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr13");
  });

  it("wires zero shell padding · square flush · compact header · no MainShell", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR13");
    expect(css).toContain("flush to window");
    expect(css).toMatch(/\.shell-wide\s*\{[\s\S]*?padding:\s*0/);
    expect(css).toMatch(/\.pt-shell\s*\{[\s\S]*?border-radius:\s*0/);
    expect(css).toMatch(/\.pt-shell\s*\{[\s\S]*?padding:\s*0/);
    expect(css).toMatch(/\.messenger-shell-layout\s*\{[\s\S]*?border-radius:\s*0/);
    expect(css).toContain(".product-doors-shell .product-doors-panel");
    expect(css).toContain("no inset rounded card / shadow well");
    expect(css).toContain("Seamless color scheme");
    expect(css).toContain(".pt-shell-header");
    expect(css).toContain('[data-demo-face="true"] .pt-shell-header .pt-shell-lede');

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("HUMAN_FIRST_HFR13_STAMP");
    expect(home).toContain("data-hfr13=");
    expect(home).not.toMatch(/from ["']@\/app\/features/);
  });

  it("checkpoint · verify wired · checklist", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-human-first-remaster-hfr13.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("Pass invent false");
    expect(ck).toContain("MainShell");

    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr13\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr13.contract.test.ts",
    );
    expect(
      readText("docs/assets/demo/human-first-remaster-2026-12/presenter-checklist.md"),
    ).toContain("HFR13");
  });
});
