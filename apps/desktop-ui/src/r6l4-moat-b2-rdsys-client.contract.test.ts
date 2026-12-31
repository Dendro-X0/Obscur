import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { MOAT_CLAIMABLE } from "./tor/tor-moat-honesty";
import {
  MOAT_RDSYS_DEFAULTS_URL,
  MOAT_RDSYS_SETTINGS_URL,
} from "./tor/tor-moat-rdsys-client";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6l4 Moat B2 Rdsys client", () => {
  it("design locks clearnet settings/defaults · meek → R6l5 · claimable after L3", () => {
    const design = readText("specs/backend/r6l4-moat-b2-rdsys-client-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6l4-moat-b2-rdsys-client.md");
    expect(design).toContain("circumvention/settings");
    expect(design).toContain("defaults");
    expect(design).toContain("meek");
    expect(design).toContain("moatClaimable true");
    expect(design).not.toMatch(/Moat Pass\s*\*\*Pass\*\*/);
    expect(design).toMatch(/No CAPTCHA|no CAPTCHA/i);
    expect(spec).toContain("data-moat-fetching");
    expect(spec).toMatch(/data-moat-claimable=(true|false)/);
  });

  it("panel wires user-initiated Rdsys fetch · no CAPTCHA · no invent lines on fail", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const client = readText("apps/desktop-ui/src/tor/tor-moat-rdsys-client.ts");
    expect(panel).toContain("requestMoatRdsysBridges");
    expect(panel).toContain("data-moat-fetching");
    expect(panel).toContain('data-testid="tor-bridges-request-moat"');
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(client).toContain(MOAT_RDSYS_SETTINGS_URL);
    expect(client).toContain(MOAT_RDSYS_DEFAULTS_URL);
    expect(client).toContain("tb_import");
    expect(client).toContain("no CAPTCHA");
    expect(client).not.toMatch(/solveChallenge|captchaAnswer|submitCaptcha/i);
    expect(client).toContain("Never invents");
  });

  it("MOAT_CLAIMABLE true after L3 · still ≠ Moat Pass invent", () => {
    expect(MOAT_CLAIMABLE).toBe(true);
  });
});
