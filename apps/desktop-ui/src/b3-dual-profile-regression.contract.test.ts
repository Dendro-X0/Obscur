import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("B3 dual-profile Soft L3/Continuity regression · BATCH B · ≠ invent Pass", () => {
  it("design + checklist", () => {
    const design = "specs/backend/b3-dual-profile-regression-smoke-design-2026-12.md";
    const checklist = "docs/program/operator-qa-ladder-2026-12.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(readText(design)).toMatch(/BATCH B/);
    expect(readText(design)).toContain("named ask");
    expect(readText(design)).toContain("verify:b3-dual-profile-smoke");
    expect(readText(checklist)).toMatch(/B3/);
  });

  it("smoke runner omits named ask · L1 Soft L3+Continuity scripts", () => {
    const runner = readText("scripts/b3-dual-profile-regression-smoke.mjs");
    expect(runner).toContain("verify:soft-l3-fixed");
    expect(runner).toContain("verify:m4b-continuity-live-restore");
    expect(runner).toContain('OBSCUR_SOFT_L3_CONTACT_NAMED_ASK: "0"');
    expect(runner).toContain('OBSCUR_CONTINUITY_LIVE_L3_NAMED_ASK: "0"');
    expect(runner).toContain("namedAskUsed: false");
    expect(runner).toContain("r9c-soft-l3-dual-device-l2-soak.mjs");
    expect(runner).toContain("m4b-continuity-live-restore-l3-soak.mjs");
  });

  it("verify wired · latest artifact after smoke", () => {
    expect(readText("package.json")).toContain("\"verify:b3-dual-profile-regression\"");
    expect(readText("package.json")).toContain("\"verify:b3-dual-profile-smoke\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "b3-dual-profile-regression.contract.test.ts",
    );
    const latest = join(REPO_ROOT, "docs/handoffs/b3-dual-profile-regression-latest.md");
    expect(existsSync(latest)).toBe(true);
    const md = readText("docs/handoffs/b3-dual-profile-regression-latest.md");
    expect(md).toContain("Soft L3 Pass invented:** false");
    expect(md).toContain("Named ask used:** false");
  });
});

