import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6d Tor remaster honesty", () => {
  it("pins R6d band + R6d1/R6d2 design · Tor Verified not claimed", () => {
    const band = readText("specs/backend/r6d-tor-remaster-honesty-band-charter-2026-11.md");
    const design = readText("specs/backend/r6d1-tor-preference-honesty-design-2026-11.md");
    const design2 = readText("specs/backend/r6d2-tor-gateway-status-probe-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6d1-tor-preference-honesty.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(band).toContain("OPEN");
    expect(band).toContain("verify:r6d");
    expect(band).toContain("Tor Verified **not** claimed");
    expect(band).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).toContain("fake Ready");
    expect(design).toContain("never report");
    expect(design2).toContain("bootstrapReady");
    expect(design2).toContain("Tor Verified not claimed");
    expect(spec).toContain("tor-honesty-badge");
    expect(recovery).toContain("R6d2");
    expect(recovery).toContain("Tor Verified");
    expect(recovery).toContain("capable-net A+B+C");
    expect(recovery).not.toMatch(/Tor Verified\*\*\s*Pass\*\*/);
  });

  it("wires Settings Tor panel + gateway resolve without PWA feature imports", () => {
    const honesty = readText("apps/desktop-ui/src/tor/tor-honesty.ts");
    const lab = readText("apps/desktop-ui/src/tor/lab-tor-ports.ts");
    const gateway = readText("apps/desktop-ui/src/tor/gateway-tor-ports.ts");
    const resolve = readText("apps/desktop-ui/src/tor/resolve-tor-ports.ts");
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(honesty).toContain("torVerifiedClaimed: false");
    expect(lab).toContain("unavailable");
    expect(gateway).toContain("probeTorGatewayStatus");
    expect(resolve).toContain("resolveDesktopUiTorPorts");
    expect(panel).toContain('data-testid="tor-preference"');
    expect(settings).toContain("TorPreferencePanel");
    expect(settings).toContain("resolveDesktopUiTorPorts");
    expect(settings).not.toContain("@/app/features");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });
});
