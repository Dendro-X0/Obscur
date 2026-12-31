import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  defaultDiscoverySearchPlugins,
  DISCOVERY_SEARCH_ENGINE_WAVE1,
  DISCOVERY_SEARCH_ENGINE_WAVE1_NAMED_ASK,
  DISCOVERY_SEARCH_ENGINE_WAVE1_OWNER,
  DISCOVERY_SEARCH_ENGINE_WAVE1_PASS_INVENT,
  DISCOVERY_SEARCH_ENGINE_WAVE1_PLUGIN_MARKETPLACE_PASS,
  DISCOVERY_SEARCH_ENGINE_WAVE1_PROOF_GATE,
  DISCOVERY_SEARCH_ENGINE_WAVE1_RELAY_DISCOVERY_PASS,
  DISCOVERY_SEARCH_ENGINE_WAVE1_STAMP,
  DISCOVERY_SEARCH_ENGINE_WAVE1_SURFACES,
  DISCOVERY_SEARCH_PLUGIN_HONESTY,
  DISCOVERY_SEARCH_PLUGINS,
} from "./discovery-search-engine-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("discovery search engine wave 1", () => {
  it("pins design · frontend · honesty", () => {
    const design = "specs/backend/discovery-search-engine-wave1-design-2026-12.md";
    const spec = "docs/frontend-spec-discovery-search-engine-wave1.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-A11Y-SEARCH");
    expect(readText(design)).toContain("L-LOCAL-PLUGINS");
    expect(readText(spec)).toContain("verify:discovery-search-engine-wave1");
    expect(readText(spec)).toContain("Skip to results");
    expect(DISCOVERY_SEARCH_ENGINE_WAVE1).toBe(true);
    expect(DISCOVERY_SEARCH_ENGINE_WAVE1_PASS_INVENT).toBe(false);
    expect(DISCOVERY_SEARCH_ENGINE_WAVE1_PLUGIN_MARKETPLACE_PASS).toBe(false);
    expect(DISCOVERY_SEARCH_ENGINE_WAVE1_RELAY_DISCOVERY_PASS).toBe(false);
    expect(DISCOVERY_SEARCH_ENGINE_WAVE1_STAMP).toBe("dse1");
    expect(DISCOVERY_SEARCH_ENGINE_WAVE1_PROOF_GATE).toBe(
      "verify:discovery-search-engine-wave1",
    );
    expect(DISCOVERY_SEARCH_ENGINE_WAVE1_NAMED_ASK).toContain("accessibility");
    expect(DISCOVERY_SEARCH_ENGINE_WAVE1_OWNER).toContain("DiscoveryDoor");
    expect(DISCOVERY_SEARCH_ENGINE_WAVE1_SURFACES).toContain("discovery-door--dse1");
    expect(DISCOVERY_SEARCH_PLUGINS.map((row) => row.id)).toEqual([
      "people",
      "messages",
      "communities",
    ]);
    expect(DISCOVERY_SEARCH_PLUGIN_HONESTY).toContain("marketplace Pass not claimed");
    expect(defaultDiscoverySearchPlugins("add_friend")).toEqual(["people"]);
  });

  it("wires surface · door · CSS without features dump", () => {
    const surface = readText("apps/desktop-ui/src/donor/DiscoverySearchSurface.tsx");
    expect(surface).toContain("discovery-search-engine");
    expect(surface).toContain("discovery-ntp-stage");
    expect(surface).toContain("discovery-ntp-pill");
    expect(surface).toContain("discovery-source-plugins");
    expect(surface).toContain("discovery-skip-results");
    expect(surface).toContain('role="search"');
    expect(surface).toContain("aria-controls");
    expect(surface).not.toMatch(/from ["']@\/app\/features/);

    const door = readText("apps/desktop-ui/src/discovery/DiscoveryDoor.tsx");
    expect(door).toContain("discovery-door--dse1");
    expect(door).toContain("DISCOVERY_SEARCH_ENGINE_WAVE1_STAMP");
    expect(door).toContain("onPluginsChange");
    expect(door).toContain("runDiscoverySearch");
    expect(door).toContain("discovery-vanity-unresolved");
    expect(door).toContain("discovery-exact-card");
    expect(door).toContain("discovery-edge-matches");
    expect(door).toContain("discovery-fingerprint-verify");
    expect(door).toContain("Use this person or reject the token");
    expect(door).toContain("bg-gradient-primary");
    expect(door).toContain("lookupRequestId");
    expect(door).toContain("lookupPasteSeed");
    expect(door).toContain("discovery-sealed-invite");
    expect(door).toContain("TrustAddQrScanPanel");
    expect(door).toContain("onOpenSearchHit");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("openGlobalSearch");
    expect(home).toContain("lookupRequestId={searchLookupRequestId}");
    expect(home).toContain("onOpenGlobalSearch={openGlobalSearch}");

    const network = readText("apps/desktop-ui/src/network/NetworkDoor.tsx");
    expect(network).toContain("network-search-handoff");
    expect(network).toContain("Find people on Search");
    expect(network).toContain('id === "discovery" && props.onOpenGlobalSearch');
    expect(network).toContain("onOpenGlobalSearch");
    expect(network).not.toContain("<DiscoveryDoor");

    const peopleResolve = readText("apps/desktop-ui/src/discovery/discovery-people-resolve.ts");
    expect(peopleResolve).toContain("classifyAddPeerInput");
    expect(peopleResolve).toContain("vanity_unresolved");
    expect(peopleResolve).toContain("relay alias Pass");

    const searchRun = readText("apps/desktop-ui/src/discovery/discovery-search-run.ts");
    expect(searchRun).toContain("AbortSignal");
    expect(searchRun).toContain("matchTrustEdges");
    expect(searchRun).toContain("runDiscoverySearch");
    expect(searchRun).toContain("remote directory Pass");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("discovery-door--dse1");
    expect(css).toContain("discovery-ntp-stage");
    expect(css).toContain("discovery-ntp-pill");
    expect(css).toContain("discovery-exact-card");
    expect(css).toContain("discovery-results-region");
    expect(css).toContain("discovery-search-engine--idle");
    expect(css).toContain(".discovery-result-card");
    expect(css).toContain(".discovery-result-code");
    expect(css).toContain(".discovery-result-body");
    expect(css).toContain(".discovery-fingerprint-verify");
    expect(css).toContain(".discovery-exact-via");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:discovery-search-engine-wave1");
  });
});
