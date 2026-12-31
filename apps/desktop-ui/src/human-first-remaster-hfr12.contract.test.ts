import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR12,
  HUMAN_FIRST_HFR12_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR12_NAMED_ASK,
  HUMAN_FIRST_HFR12_OWNER,
  HUMAN_FIRST_HFR12_PASS_INVENT,
  HUMAN_FIRST_HFR12_PROOF_GATE,
  HUMAN_FIRST_HFR12_STAMP,
} from "./human-first-remaster-hfr12";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR12 · full-bleed desktop shell · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false · MainShell dump false", () => {
    const design = "specs/backend/human-first-remaster-hfr12-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr12.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("full-bleed");
    expect(readText(design)).toContain("portrait");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr12");
    expect(readText(spec)).toContain("max-width: none");
    expect(HUMAN_FIRST_HFR12).toBe(true);
    expect(HUMAN_FIRST_HFR12_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR12_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR12_NAMED_ASK).toBe("human-first-remaster HFR12");
    expect(HUMAN_FIRST_HFR12_PROOF_GATE).toBe("verify:human-first-remaster-hfr12");
    expect(HUMAN_FIRST_HFR12_OWNER).toContain("styles.css");
    expect(HUMAN_FIRST_HFR12_STAMP).toBe("hfr12");
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr12");
  });

  it("wires full-bleed shell · no portrait width caps · no MainShell", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR12");
    expect(css).toContain("full-bleed");
    expect(css).toMatch(/\.shell-wide\s*\{[\s\S]*max-width:\s*none/);
    expect(css).toMatch(/\.product-door-surface\s*\{[\s\S]*width:\s*100%/);
    expect(css).toContain("max-height: none");
    expect(css).not.toContain("width: min(100%, 72rem)");
    expect(css).not.toContain("max-width: 76rem");
    expect(css).not.toContain("width: min(100%, 56rem)");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("HUMAN_FIRST_HFR12_STAMP");
    expect(home).toContain("data-hfr12=");
    expect(home).not.toMatch(/from ["']@\/app\/features/);

    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("shell shell-wide");
  });

  it("checkpoint · verify wired · checklist", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-human-first-remaster-hfr12.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("Pass invent false");
    expect(ck).toContain("MainShell");

    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr12\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr12.contract.test.ts",
    );
    expect(
      readText("docs/assets/demo/human-first-remaster-2026-12/presenter-checklist.md"),
    ).toContain("HFR12");
  });
});
