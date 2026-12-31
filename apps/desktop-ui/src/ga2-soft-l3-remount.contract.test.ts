import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  classifyGa2RemountReadiness,
  GA2,
  GA2_GA_CLAIMABLE,
  GA2_MAIN_SHELL_DUMP,
  GA2_NAMED_ASK,
  GA2_OWNER,
  GA2_PASS_INVENT,
  GA2_PASS_STAMP,
  GA2_PROOF_GATE,
  GA2_REMOUNT_CLAIMABLE,
  GA2_REMOUNT_NAMED_ASK_ENV,
  GA2_REMOUNT_PASS,
  GA2_SOFT_L3_FIXED_RETAINED,
  GA2_STAMP,
  GA2_SURFACES,
} from "./ga2-soft-l3-remount";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA2 · Soft L3 remount Pass · GA2c stamp", () => {
  it("pins design · frontend · remount Pass stamp · Fixed retained · ga false", () => {
    const design = "specs/backend/ga2-soft-l3-remount-design-2026-12.md";
    const spec = "docs/frontend-spec-ga2-soft-l3-remount.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GA2");
    expect(readText(design)).toContain("remountClaimable");
    expect(readText(design)).toContain("GA2c");
    expect(readText(design)).toContain("CLOSED");
    expect(readText(spec)).toContain("verify:ga2");
    expect(GA2).toBe(true);
    expect(GA2_PASS_INVENT).toBe(false);
    expect(GA2_REMOUNT_CLAIMABLE).toBe(true);
    expect(GA2_REMOUNT_PASS).toBe(true);
    expect(GA2_PASS_STAMP).toBe("ga2c");
    expect(GA2_SOFT_L3_FIXED_RETAINED).toBe(true);
    expect(GA2_MAIN_SHELL_DUMP).toBe(false);
    expect(GA2_GA_CLAIMABLE).toBe(false);
    expect(GA2_NAMED_ASK).toBe("GA2 soft L3 remount");
    expect(GA2_PROOF_GATE).toBe("verify:ga2");
    expect(GA2_OWNER).toContain("r9c-soft-l3-dual-device-l2-soak");
    expect(GA2_STAMP).toBe("ga2");
    expect(GA2_REMOUNT_NAMED_ASK_ENV).toBe("OBSCUR_SOFT_L3_REMOUNT_NAMED_ASK");
    expect([...GA2_SURFACES]).toEqual([
      "ga2-soft-l3-remount",
      "OBSCUR_SOFT_L3_REMOUNT_NAMED_ASK",
      "dualDeviceSoftL3L2Pass",
    ]);
  });

  it("probe invent fence · soak remountClaimable true · checklist CLOSED", () => {
    const blocked = classifyGa2RemountReadiness({
      cdpAReachable: false,
      cdpBReachable: false,
      softL3RelayReachable: false,
    });
    expect(blocked.classification).toBe("Blocked");
    expect(blocked.remountClaimable).toBe(false);

    const readyPreflight = classifyGa2RemountReadiness({
      cdpAReachable: true,
      cdpBReachable: true,
      softL3RelayReachable: true,
    });
    expect(readyPreflight.classification).toBe("Ready");
    expect(readyPreflight.remountClaimable).toBe(false);

    const soak = "docs/handoffs/ga2-soft-l3-remount-soak-latest.md";
    expect(existsSync(join(REPO_ROOT, soak))).toBe(true);
    expect(readText(soak)).toContain("Pass");
    expect(readText(soak)).toContain("remountClaimable: true");
    expect(readText(soak)).toContain("dualDeviceSoftL3L2Pass: true");

    const soakJson = JSON.parse(
      readText("docs/handoffs/ga2-soft-l3-remount-soak-latest.json"),
    ) as {
      remountClaimable?: boolean;
      dualDeviceSoftL3L2Pass?: boolean;
      remountPassStamped?: boolean;
    };
    expect(soakJson.remountClaimable).toBe(true);
    expect(soakJson.dualDeviceSoftL3L2Pass).toBe(true);
    expect(soakJson.remountPassStamped).toBe(true);

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga2");

    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA2");
    expect(checklist).toContain("CLOSED");
    expect(checklist).toContain("remountClaimable true");
  });
});
