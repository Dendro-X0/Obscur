/**
 * NWP1 — Network / Discovery stranger residual densify.
 * Soft L3 invent not claimed · invent-contacts false · Pass invent false · MainShell dump false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { NETWORK_POLISH_WAVE1_STAMP } from "./network-polish-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("NWP1 Network / Discovery residual densify", () => {
  it("stamps nwp1 · wires Network + Discovery · manage EmptyState · no invent contacts", () => {
    expect(NETWORK_POLISH_WAVE1_STAMP).toBe("nwp1");

    const network = readText("apps/desktop-ui/src/network/NetworkDoor.tsx");
    expect(network).toContain("NETWORK_POLISH_WAVE1_STAMP");
    expect(network).toContain("network-door--nwp1");
    expect(network).toContain("network-stage-header--nwp1");
    expect(network).toContain("network-manage-stage--nwp1");
    expect(network).toContain("EmptyState");
    expect(network).toContain("Manage profiles elsewhere");
    expect(network).not.toMatch(/from ["']@\/app\/features/);

    const chrome = readText("apps/desktop-ui/src/donor/NetworkDirectoryChromeSurface.tsx");
    expect(chrome).toContain("network-directory-chrome--nwp1");
    expect(chrome).toContain("NETWORK_POLISH_WAVE1_STAMP");
    expect(chrome).toContain(">Directory<");
    expect(chrome).toContain("LayoutViewToggle");
    expect(chrome).toContain('testIdPrefix="network-view"');
    expect(chrome).not.toMatch(/from ["']@\/app\/features/);

    const networkDoor = readText("apps/desktop-ui/src/network/NetworkDoor.tsx");
    expect(networkDoor).toContain("viewMode={viewMode}");
    expect(networkDoor).toContain("onViewModeChange={setViewMode}");

    const discovery = readText("apps/desktop-ui/src/discovery/DiscoveryDoor.tsx");
    expect(discovery).toContain("NETWORK_POLISH_WAVE1_STAMP");
    expect(discovery).toContain("discovery-door--nwp1");
    expect(discovery).not.toMatch(/from ["']@\/app\/features/);
  });

  it("pins NWP1 CSS · primary tokens · no #fff bleach on new bands", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"))).toBe(true);
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".network-directory-chrome--nwp1");
    expect(css).toContain(".network-stage-header--nwp1");
    expect(css).toContain(".network-manage-stage--nwp1");
    expect(css).toContain("no emerald glow invent");
    expect(css).not.toMatch(/\.network-stage-header--nwp1\s*\{[^}]*background:\s*#fff/s);
    expect(css).not.toMatch(/\.network-manage-stage--nwp1\s*\{[^}]*background:\s*#fff/s);
    expect(css).not.toMatch(
      /\.network-directory-heading-dot\s*\{[^}]*background:\s*#10b981/s,
    );
  });
});
