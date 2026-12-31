import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  OPERATOR_QA_CHEAP_LADDER,
  OPERATOR_QA_FULL_LADDER_SCRIPT,
  OPERATOR_QA_NON_CLAIMS,
  describeOperatorQaLadderHonesty,
  operatorQaCheapScriptNames,
} from "./shell/operator-qa-ladder";
import { PACKAGED_DEMO_VERIFY_LADDER } from "./shell/packaged-demo-readiness";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("B1 operator QA ladder · BATCH B · ≠ D1.28 invent", () => {
  it("design + checklist + honesty", () => {
    const design = "specs/backend/b1-operator-qa-ladder-design-2026-12.md";
    const checklist = "docs/program/operator-qa-ladder-2026-12.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, checklist))).toBe(true);
    expect(readText(design)).toMatch(/BATCH B/);
    expect(readText(design)).toContain("verify:operator-qa-ladder");
    expect(readText(checklist)).toContain("pnpm verify:operator-qa-ladder");
    expect(readText(checklist)).toMatch(/packaged demo Pass/i);
    expect(describeOperatorQaLadderHonesty()).toMatch(/Pass not claimed/);
  });

  it("cheap ladder covers D1 + BATCH A + M1e + M6 · full stays demo-ladder", () => {
    const scripts = operatorQaCheapScriptNames();
    expect(scripts).toEqual([
      "verify:d1",
      "verify:d1-cold",
      "verify:a1-quarantine-product-face",
      "verify:a2-trust-settings-lab-panel",
      "verify:a3-settings-daily-product-face",
      "verify:a4-files-trust-lab-chrome",
      "verify:m1e",
      "verify:m6a-platform-adapter-kit",
      "verify:m6b-platform-naming",
    ]);
    expect(OPERATOR_QA_CHEAP_LADDER).toHaveLength(9);
    expect(OPERATOR_QA_FULL_LADDER_SCRIPT).toBe("verify:demo-ladder");
    expect(OPERATOR_QA_NON_CLAIMS).toContain("D1.28 invent");
    expect(OPERATOR_QA_NON_CLAIMS).toContain("packagedDemo Pass invent");
  });

  it("does not mutate PACKAGED_DEMO_VERIFY_LADDER · runner + verify wired", () => {
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-27");
    expect(PACKAGED_DEMO_VERIFY_LADDER).not.toContain("verify:d1-28");
    expect(existsSync(join(REPO_ROOT, "scripts/operator-qa-ladder.mjs"))).toBe(true);
    const runner = readText("scripts/operator-qa-ladder.mjs");
    expect(runner).toContain("verify:a4-files-trust-lab-chrome");
    expect(runner).toContain("packagedDemoPassClaimed: false");
    expect(readText("package.json")).toContain("\"verify:operator-qa-ladder\"");
    expect(readText("package.json")).toContain("\"verify:b1-operator-qa-ladder\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "b1-operator-qa-ladder.contract.test.ts",
    );
  });
});
