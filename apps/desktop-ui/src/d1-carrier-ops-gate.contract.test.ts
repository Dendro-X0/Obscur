import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("D1 carrier-ops gate · BATCH D · ≠ invent P4i/Matrix/Tor Pass", () => {
  it("design + P4i parent", () => {
    const design = "specs/backend/d1-carrier-ops-gate-design-2026-12.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(readText(design)).toMatch(/BATCH D/);
    expect(readText(design)).toContain("OBSCUR_PRIVATE_DC_OPERATOR_BASE_URL");
    expect(readText(design)).toContain("platform-p4i-private-dc-operator-soak");
    expect(readText(design)).toMatch(/Tor/);
    expect(readText(design)).toMatch(/Matrix/);
  });

  it("smoke runner + verify wired", () => {
    const runner = readText("scripts/d1-carrier-ops-gate.mjs");
    expect(runner).toContain("platform-p4i-private-dc-operator-soak.mjs");
    expect(runner).toContain("load-pwa-env-local");
    expect(runner).toContain("OBSCUR_MATRIX_HS_URL");
    expect(runner).toContain("matrix-atom-a-soak.mjs");
    expect(runner).toContain("livePassClaimed: false");
    expect(runner).toContain("OBSCUR_TOR_RECHARTER");
    expect(readText("package.json")).toContain("\"verify:d1-carrier-ops-gate\"");
    expect(readText("package.json")).toContain("\"verify:d1-carrier-ops-smoke\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "d1-carrier-ops-gate.contract.test.ts",
    );
  });

  it("latest artifact · live Pass not claimed", () => {
    const latest = join(REPO_ROOT, "docs/handoffs/d1-carrier-ops-gate-latest.md");
    expect(existsSync(latest)).toBe(true);
    const md = readText("docs/handoffs/d1-carrier-ops-gate-latest.md");
    expect(md).toContain("live Pass claimed: **false**");
    expect(md).toMatch(/m2a-p4i/);
  });
});
