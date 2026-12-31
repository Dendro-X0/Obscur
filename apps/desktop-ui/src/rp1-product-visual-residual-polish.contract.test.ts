import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("RP1 residual polish · SoftL3Fixed + Matrix Copy strip", () => {
  it("design + frontend spec lock residual polish · no invent Pass", () => {
    const design = readText(
      "specs/backend/rp1-product-visual-residual-polish-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-rp1-product-visual-residual-polish.md");
    expect(design).toContain("SoftL3FixedReadinessPanel");
    expect(design).toContain("MatrixSessionDoor");
    expect(design).toContain("verify:rp1-visual");
    expect(design).toContain("_cue_retired_rp1");
    expect(spec).toContain("soft-l3-fixed-readiness-refresh");
    expect(spec).toContain("matrix-session-refresh");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("Soft L3 Fixed readiness keeps Refresh · drops Copy theater", () => {
    const panel = readText(
      "apps/desktop-ui/src/trust/SoftL3FixedReadinessPanel.tsx",
    );
    expect(panel).toMatch(
      /data-obscur-visual=\{SL3F_VISUAL_STAMP\}|data-obscur-visual="(rp1|sl3f)"/,
    );
    expect(panel).toContain("soft-l3-fixed-readiness-refresh");
    expect(panel).toContain("soft-l3-fixed-readiness-honesty");
    expect(panel).toContain("soft-l3-fixed-readiness-summary");
    expect(panel).toContain("soft-l3-fixed-criterion");
    expect(panel).toContain("Soft L3 invent not claimed");
    expect(panel).not.toContain("copyMessagePlaintext");
    expect(panel).not.toContain("Copy-copy");
    expect(panel).not.toContain("soft-l3-fixed-readiness-copy");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });

  it("Matrix session door keeps Refresh · drops Copy theater", () => {
    const door = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(door).toContain('data-obscur-visual="rp1"');
    expect(door).toContain("matrix-session-refresh");
    expect(door).toContain("refreshSessionFace");
    expect(door).toContain("matrix-login-password");
    expect(door).toContain("matrix-login-token");
    expect(door).toContain("matrix-logout");
    expect(door).toContain("≠ Olm");
    expect(door).toContain("≠ live-HS Pass");
    expect(door).not.toContain("copyMessagePlaintext");
    expect(door).not.toContain("Copy-copy");
    expect(door).not.toContain("matrix-session-door-copy");
    expect(door).not.toMatch(/from ["']@\/app\/features/);
  });

  it("retired residual Copy pins quarantined · refresh contracts kept", () => {
    const readme = readText("apps/desktop-ui/src/_cue_retired_rp1/README.md");
    const vitest = readText("apps/desktop-ui/vitest.config.ts");
    expect(readme).toContain("RP1");
    expect(vitest).toContain("_cue_retired_rp1");
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/_cue_retired_rp1/r1347-remaster-soft-fixed-readiness-copy.contract.test.ts",
    ))).toBe(true);
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/_cue_retired_rp1/r1290-remaster-matrix-session-door-copy.contract.test.ts",
    ))).toBe(true);
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/r38-remaster-matrix-session-refresh.contract.test.ts",
    ))).toBe(true);
    expect(existsSync(join(
      REPO_ROOT,
      "apps/desktop-ui/src/r40-remaster-readiness-quarantine-refresh.contract.test.ts",
    ))).toBe(true);
  });
});
