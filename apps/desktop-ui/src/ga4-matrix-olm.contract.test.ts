import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  classifyGa4OlmReadiness,
  GA4,
  GA4_DUAL_LOGIN_INVENT,
  GA4_GA_CLAIMABLE,
  GA4_MAIN_SHELL_DUMP,
  GA4_MATRIX_CLEARTEXT_PASS_RETAINED,
  GA4_MXC_INVENT,
  GA4_NAMED_ASK,
  GA4_OLM_CLAIMABLE,
  GA4_OLM_NAMED_ASK_ENV,
  GA4_OLM_PRODUCT_PATH_TIP_RETAINED,
  GA4_OWNER,
  GA4_PASS_INVENT,
  GA4_PROOF_GATE,
  GA4_STAMP,
  GA4_SURFACES,
  GA4_VODOZEMAC_TIP_RETAINED,
} from "./ga4-matrix-olm";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA4 · Matrix Olm · GA4a/GA4b · module olmClaimable false", () => {
  it("pins design · frontend · invent false · parents retained · soak harness", () => {
    const design = "specs/backend/ga4-matrix-olm-promote-design-2026-12.md";
    const spec = "docs/frontend-spec-ga4-matrix-olm-promote.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GA4");
    expect(readText(design)).toContain("olmClaimable");
    expect(readText(design)).toContain("Blocked (operator)");
    expect(readText(design)).toContain("Blocked (olm_env)");
    expect(readText(design)).toContain("GA4a");
    expect(readText(design)).toContain("GA4b");
    expect(readText(spec)).toContain("verify:ga4");
    expect(GA4).toBe(true);
    expect(GA4_PASS_INVENT).toBe(false);
    expect(GA4_OLM_CLAIMABLE).toBe(false);
    expect(GA4_MATRIX_CLEARTEXT_PASS_RETAINED).toBe(true);
    expect(GA4_OLM_PRODUCT_PATH_TIP_RETAINED).toBe(true);
    expect(GA4_VODOZEMAC_TIP_RETAINED).toBe(true);
    expect(GA4_DUAL_LOGIN_INVENT).toBe(false);
    expect(GA4_MXC_INVENT).toBe(false);
    expect(GA4_MAIN_SHELL_DUMP).toBe(false);
    expect(GA4_GA_CLAIMABLE).toBe(false);
    expect(GA4_NAMED_ASK).toBe("GA4 Matrix Olm");
    expect(GA4_PROOF_GATE).toBe("verify:ga4");
    expect(GA4_OWNER).toContain("ga4-matrix-olm-l3-soak");
    expect(existsSync(join(REPO_ROOT, "scripts/ga4-matrix-olm-l3-soak.mjs"))).toBe(true);
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/matrix/ga4-matrix-olm-l3-soak.ts"))).toBe(true);
    expect(GA4_STAMP).toBe("ga4");
    expect(GA4_OLM_NAMED_ASK_ENV).toBe("OBSCUR_MATRIX_OLM_LIVE_NAMED_ASK");
    expect([...GA4_SURFACES]).toEqual([
      "ga4-matrix-olm",
      "OBSCUR_MATRIX_OLM_LIVE_NAMED_ASK",
      "olmClaimable",
    ]);
  });

  it("readiness classifier refuses olmClaimable · Blocked when env down", () => {
    const blocked = classifyGa4OlmReadiness({
      productPathWired: false,
      liveHsReady: false,
      dualDeviceReady: false,
    });
    expect(blocked.classification).toBe("Blocked");
    expect(blocked.blockReason).toBe("operator");
    expect(blocked.olmClaimable).toBe(false);

    const hsDown = classifyGa4OlmReadiness({
      productPathWired: true,
      liveHsReady: false,
      dualDeviceReady: false,
    });
    expect(hsDown.classification).toBe("Blocked");
    expect(hsDown.blockReason).toBe("operator");
    expect(hsDown.detail).toContain("HS");

    const olmEnv = classifyGa4OlmReadiness({
      productPathWired: true,
      liveHsReady: true,
      dualDeviceReady: false,
    });
    expect(olmEnv.classification).toBe("Blocked");
    expect(olmEnv.blockReason).toBe("olm_env");
    expect(olmEnv.olmClaimable).toBe(false);

    const readyPreflight = classifyGa4OlmReadiness({
      productPathWired: true,
      liveHsReady: true,
      dualDeviceReady: true,
    });
    expect(readyPreflight.classification).toBe("Ready");
    expect(readyPreflight.olmClaimable).toBe(false);

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga4");
    const rootPkg = readText("package.json");
    expect(rootPkg).toContain("soak:ga4-matrix-olm-l3");

    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA4");
    expect(checklist).toContain("olmClaimable");

    const soak = "docs/handoffs/ga4-matrix-olm-soak-latest.md";
    expect(existsSync(join(REPO_ROOT, soak))).toBe(true);
    const soakText = readText(soak);
    expect(soakText).toMatch(/Verdict:\s*\*\*(Pass|Partial|Blocked)\*\*/);
    expect(soakText).toContain("gaClaimable: false");

    const deferDraft = "docs/handoffs/ga4-olm-ga-defer-ack-draft-2026-12.md";
    expect(existsSync(join(REPO_ROOT, deferDraft))).toBe(true);
    const defer = readText(deferDraft);
    expect(defer).toContain("ACK'D");
    expect(defer).toContain("PARKED");
    expect(defer).toContain("olmClaimable remains false");
    expect(defer).toContain("maintainer 签 GA-defer");
    expect(defer).not.toMatch(/olmClaimable\s*=\s*true/);
    expect(checklist).toContain("ga4-olm-ga-defer-ack-draft-2026-12.md");
    expect(checklist).toContain("GA-defer (ACK)");

    const matrixDoor = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(matrixDoor).toContain("matrix-olm-ga-defer-honesty");
    expect(matrixDoor).toContain('data-ga4-olm-claimable="false"');
    expect(matrixDoor).toContain("GA-defer (ACK)");
    expect(matrixDoor).toContain("≠ Olm Pass");

    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(en).toContain("Encrypted Matrix (Olm) is not claimable on this release");
  });
});
