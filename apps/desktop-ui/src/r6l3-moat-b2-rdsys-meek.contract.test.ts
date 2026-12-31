import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  describeMoatGuideHonesty,
  describeMoatRequestHonesty,
  MOAT_CLAIMABLE,
} from "./tor/tor-moat-honesty";
import { detectBridgeTransports } from "./tor/tor-bridges";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6l3 Moat B2 Design ACK · Rdsys / meek prep", () => {
  it("design locks CANCELLED BridgeDB/CAPTCHA · client PARKED · meek prep", () => {
    const design = readText("specs/backend/r6l3-moat-b2-rdsys-meek-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6l3-moat-b2-rdsys-meek.md");
    expect(design).toContain("Rdsys");
    expect(design).toContain("BridgeDB");
    expect(design).toContain("CANCELLED");
    expect(design).toContain("meek_lite");
    expect(design).toMatch(/moatClaimable false until soak|MOAT_CLAIMABLE.*true|unlocked by R6l6/i);
    expect(design).toContain("PARKED");
    expect(design).not.toMatch(/Moat Pass\s*\*\*Pass\*\*/);
    expect(spec).toMatch(/data-moat-claimable=(true|false)/);
    expect(spec).toContain("No Rdsys client");
  });

  it("honesty refuses Moat Pass invent · claimable after L3", () => {
    expect(MOAT_CLAIMABLE).toBe(true);
    const request = describeMoatRequestHonesty();
    const guide = describeMoatGuideHonesty();
    expect(request).toContain("BridgeDB retired");
    expect(request).toContain("moatClaimable true");
    expect(request).toContain("≠ Moat Pass");
    expect(guide).toContain("no CAPTCHA");
    expect(guide).toContain("no BridgeDB invent");
    expect(guide).toContain("≠ Tor Verified");
    expect(request).toContain("meek_lite");
  });

  it("meek_lite CTP remains · honesty forbids CAPTCHA invent", () => {
    const helper = readText("apps/desktop-ui/src/tor/tor-moat-honesty.ts");
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const gateway = readText("apps/tor-gateway/src/tor_manager.rs");
    expect(helper).toContain("MOAT_BRIDGES_PROJECT_URL");
    expect(helper).not.toMatch(/captcha\s+solve|solveChallenge/i);
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(gateway).toContain("ClientTransportPlugin meek_lite exec");
    expect(gateway).toContain("needs_meek");
  });

  it("detectBridgeTransports recognizes meek_lite", () => {
    expect(
      detectBridgeTransports([
        "Bridge meek_lite 192.0.2.2:443 url=https://example.invalid/ front=cdn.example",
      ]),
    ).toEqual(["meek_lite"]);
  });
});
