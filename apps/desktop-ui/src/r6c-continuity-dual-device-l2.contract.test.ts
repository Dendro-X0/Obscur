import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6c Continuity dual-device L2", () => {
  it("pins R6c design + soak harness non-claims", () => {
    const design = readText("specs/backend/r6c-continuity-dual-device-l2-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6c-continuity-dual-device-l2.md");
    const soak = readText("scripts/r6c-continuity-dual-device-l2-soak.mjs");
    const local = readText("apps/desktop-ui/src/continuity/continuity-dual-device-l2-local.ts");
    expect(design).toContain("verify:r6c");
    expect(design).toContain("Local dual-profile L2");
    expect(design).toContain("Continuity Pass not claimed");
    expect(spec).toContain("dual_device_l2");
    expect(local).toContain("runContinuityDualDeviceL2Local");
    expect(local).toContain("continuityPassClaimable: false");
    expect(soak).toContain("OBSCUR_PRIVATE_DC_OPERATOR_BASE_URL");
    expect(soak).toContain("dualDeviceL2Pass");
    expect(soak).toContain("Continuity Pass");
    expect(soak).not.toMatch(/continuityPassClaimable:\s*true/);
  });

  it("browser remaster readiness defaults dual-device owed · local L2 ≠ marketing Pass", () => {
    const readiness = readText("apps/desktop-ui/src/continuity/continuity-pass-readiness.ts");
    const dual = readText("apps/desktop-ui/src/continuity/continuity-dual-device-l2.ts");
    expect(readiness).toContain("dual_device_l2");
    expect(readiness).toContain("dualDeviceL2Pass: false");
    expect(dual).toContain("continuityDualDeviceL2Met");
    expect(dual).toContain("continuityPassMarketingClaimable");
    expect(dual).not.toMatch(/from ["']@\/app\/features/);
  });

  it("soak without operator URL exits Blocked (3)", () => {
    const result = spawnSync(
      process.execPath,
      [join(REPO_ROOT, "scripts/r6c-continuity-dual-device-l2-soak.mjs")],
      {
        cwd: REPO_ROOT,
        env: {
          ...process.env,
          OBSCUR_PRIVATE_DC_OPERATOR_BASE_URL: "",
        },
        encoding: "utf8",
      },
    );
    expect(result.status).toBe(3);
    const latest = readText("docs/handoffs/r6c-continuity-dual-device-l2-soak-latest.json");
    expect(latest).toContain('"verdict": "Blocked"');
    expect(latest).toContain('"dualDeviceL2Pass": false');
    expect(latest).toContain('"continuityPassClaimable": false');
  });
});
