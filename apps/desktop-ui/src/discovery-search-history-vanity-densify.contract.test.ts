import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("discovery search history · vanity densify", () => {
  it("locks tip · cues · frontend spec · no PWA dump", () => {
    const tip = "docs/program/discovery-search-history-vanity-densify-2026-12.md";
    const spec = "docs/frontend-spec-discovery-search-history-vanity-densify.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(
      REPO_ROOT,
      "docs/assets/ui-cues/discovery-exact-2026-12/remaster-vanity-still-needs-share.png",
    ))).toBe(true);
    expect(readText(tip)).toContain("Search history");
    expect(readText(tip)).toContain("Vanity card densify");
    expect(readText(tip)).not.toMatch(/from ["']@\/app\/features/);
    expect(readText(spec)).toContain("DiscoverySearchHistorySurface");
    expect(readText(spec)).toContain("localStorage");
  });

  it("wires history module · surface · door · CSS dual-theme tokens", () => {
    const history = readText("apps/desktop-ui/src/discovery/discovery-search-history.ts");
    const surface = readText("apps/desktop-ui/src/donor/DiscoverySearchHistorySurface.tsx");
    const searchSurface = readText("apps/desktop-ui/src/donor/DiscoverySearchSurface.tsx");
    const door = readText("apps/desktop-ui/src/discovery/DiscoveryDoor.tsx");
    const css = readText("apps/desktop-ui/src/styles.css");
    const donorIndex = readText("apps/desktop-ui/src/donor/index.ts");

    expect(history).toContain("DISCOVERY_SEARCH_HISTORY_STORAGE_PREFIX");
    expect(history).toContain("pushDiscoverySearchHistory");
    expect(history).toContain("removeDiscoverySearchHistoryEntry");
    expect(history).toContain("clearDiscoverySearchHistory");

    expect(surface).toContain("discovery-search-history");
    expect(surface).toContain("role=\"listbox\"");
    expect(surface).toContain("discovery-search-history-delete");
    expect(surface).toContain("discovery-search-history-delete-icon");
    expect(surface).toContain("Clear history");
    expect(surface).not.toContain("discovery-search-history-toggle");
    expect(surface).not.toMatch(/from ["']@\/app\/features/);

    expect(searchSurface).toContain("historySlot");
    expect(searchSurface).toContain("onHistoryEscape");
    expect(searchSurface).toContain("historyOpen");
    expect(searchSurface).toContain("discovery-ntp-query-wrap");
    expect(searchSurface).toContain("discovery-ntp-history");

    expect(door).toContain("onHistoryEscape");
    expect(css).toContain("width: 2.85rem");
    expect(css).toContain("isolation: isolate");
    expect(css).toContain(".discovery-search-history-delete");
    expect(css).toContain(".discovery-search-history-delete-icon");
    expect(css).toContain("width: 1.35rem");

    expect(door).toContain("DiscoverySearchHistorySurface");
    expect(door).toContain("pushDiscoverySearchHistory");
    expect(door).toContain("discovery-vanity-unresolved-face");
    expect(door).toContain("discovery-exact-card");
    expect(door).toContain("discovery-exact-face-row");
    expect(door).toContain("Add this contact");
    expect(door).toContain("discovery-vanity-add-contact");
    expect(door).toContain("discovery-vanity-paste-durable");
    expect(door).toContain("Paste in Search");
    expect(door).toContain("discovery-exact-cta--secondary");
    expect(door).toContain("No face yet");
    expect(door).toContain("openContactDetails");
    expect(door).toContain("openUnresolvedContactDetails");
    expect(door).toContain("focusPasteDurableShare");
    expect(door).toContain("unresolvedFriendCode");
    expect(door).toContain("onContactAdded");
    expect(door).toContain("discovery-exact-card--interactive");
    expect(door).toContain('data-contact-open={canOpenContact ? "true" : "false"}');
    expect(door).toContain('data-contact-open="unresolved"');
    expect(door).toContain("discovery-edge-match-row--interactive");
    expect(door).toContain("discovery-search-query");
    expect(door).toContain("then Send");
    expect(door).toContain("Save on this device");
    expect(door).toContain("saveExactContactOnDevice");
    expect(door).toContain("discovery-send-invitation");
    expect(door).toContain("Names aren’t a global directory");
    expect(door).toContain("discovery-empty-paste-hint");
    expect(door).not.toContain("Open Add contact");
    expect(door).not.toContain("Not on this window");
    expect(door).toContain("profileId");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    expect(searchSurface).toContain('data-results={typeof props.resultCount === "number" ? "true" : "false"}');
    expect(searchSurface).toContain("result${props.resultCount === 1 ? \"\" : \"s\"}");

    expect(donorIndex).toContain("DiscoverySearchHistorySurface");

    expect(css).toContain(".discovery-search-history");
    expect(css).toContain(".discovery-ntp-history");
    expect(css).toContain(".dark .discovery-search-history");
    expect(css).toContain(".discovery-exact-card");
    expect(css).toContain(".discovery-exact-card--interactive");
    expect(css).toContain(".discovery-edge-match-row--interactive");
    expect(css).toContain("width: min(42rem, 100%)");
    expect(css).toContain("@media (max-width: 767px)");
    expect(css).toContain("@media (max-width: 1023px)");
    expect(css).toContain("discovery-exact-cta--secondary");
    expect(css).toContain("translateY(-1px)");
    expect(css).toContain("margin-left: auto");
    expect(css).toContain("var(--card)");
    expect(css).toContain("var(--foreground)");
  });
});
