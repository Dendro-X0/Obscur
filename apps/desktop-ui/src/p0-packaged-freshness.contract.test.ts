import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  P0_PACKAGED_FRESHNESS_ASK_ENV,
  P0_PACKAGED_FRESHNESS_COMMANDS,
  P0_PACKAGED_FRESHNESS_DISCIPLINE_CLAIMABLE,
  P0_PACKAGED_FRESHNESS_ENSURE,
  P0_PACKAGED_FRESHNESS_L4_INVENT,
  P0_PACKAGED_FRESHNESS_LIB,
  P0_PACKAGED_FRESHNESS_NAMED_ASK,
  P0_PACKAGED_FRESHNESS_OWNER,
  P0_PACKAGED_FRESHNESS_PARENTS,
  P0_PACKAGED_FRESHNESS_PLAN,
  P0_PACKAGED_FRESHNESS_PROOF_GATE,
  P0_PACKAGED_FRESHNESS_SOFT_INVENT,
  P0_PACKAGED_FRESHNESS_STANDARD,
  P0_PACKAGED_FRESHNESS_STAMP,
  P0_PACKAGED_FRESHNESS_TIP,
} from "./p0-packaged-freshness";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("P0.3 · packaged freshness discipline · Soft invent false", () => {
  it("pins stamp · scripts · tip · invent fences", () => {
    expect(P0_PACKAGED_FRESHNESS_STAMP).toBe("p0-packaged-freshness");
    expect(P0_PACKAGED_FRESHNESS_NAMED_ASK).toBe("P0.3 packaged freshness");
    expect(P0_PACKAGED_FRESHNESS_PROOF_GATE).toBe("verify:p0-packaged-freshness");
    expect(P0_PACKAGED_FRESHNESS_OWNER).toContain("p0-packaged-freshness");
    expect(P0_PACKAGED_FRESHNESS_SOFT_INVENT).toBe(false);
    expect(P0_PACKAGED_FRESHNESS_L4_INVENT).toBe(false);
    expect(P0_PACKAGED_FRESHNESS_ASK_ENV).toBe(false);
    expect(P0_PACKAGED_FRESHNESS_DISCIPLINE_CLAIMABLE).toBe(true);
    expect(P0_PACKAGED_FRESHNESS_COMMANDS).toContain("pnpm test:ensure-latest-packaged");
    expect(P0_PACKAGED_FRESHNESS_PARENTS).toContain("ga-claimable");

    expect(existsSync(join(REPO_ROOT, P0_PACKAGED_FRESHNESS_LIB))).toBe(true);
    expect(existsSync(join(REPO_ROOT, P0_PACKAGED_FRESHNESS_ENSURE))).toBe(true);
    expect(existsSync(join(REPO_ROOT, P0_PACKAGED_FRESHNESS_STANDARD))).toBe(true);
    expect(existsSync(join(REPO_ROOT, P0_PACKAGED_FRESHNESS_PLAN))).toBe(true);
    expect(existsSync(join(REPO_ROOT, P0_PACKAGED_FRESHNESS_TIP))).toBe(true);

    const pkg = JSON.parse(readText("package.json")) as { scripts: Record<string, string> };
    expect(pkg.scripts["test:packaged-exe-freshness"]).toContain("packaged-exe-freshness.test");
    expect(pkg.scripts["test:ensure-latest-packaged"]).toContain("ensure-latest-packaged-exe");
    expect(pkg.scripts["test:ensure-latest-packaged:check"]).toContain("--check-only");

    const tip = readText(P0_PACKAGED_FRESHNESS_TIP);
    expect(tip).toMatch(/P0\.3/);
    expect(tip).toMatch(/Soft invent false/i);
    expect(tip).toMatch(/L4 invent false|≠ invent.*L4/i);

    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(uiPkg).toContain("verify:p0-packaged-freshness");
  });
});
