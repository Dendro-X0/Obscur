/**
 * Discovery Search Engine Wave 1 — search-engine face · a11y · local source plugins.
 * ≠ invent relay discovery Pass · ≠ invent plugin marketplace Pass · ≠ MainShell dump.
 */

export const DISCOVERY_SEARCH_ENGINE_WAVE1 = true as const;
export const DISCOVERY_SEARCH_ENGINE_WAVE1_PASS_INVENT = false as const;
export const DISCOVERY_SEARCH_ENGINE_WAVE1_PLUGIN_MARKETPLACE_PASS = false as const;
export const DISCOVERY_SEARCH_ENGINE_WAVE1_RELAY_DISCOVERY_PASS = false as const;
export const DISCOVERY_SEARCH_ENGINE_WAVE1_NAMED_ASK =
  "Discovery search engine · accessibility · local plugins" as const;
export const DISCOVERY_SEARCH_ENGINE_WAVE1_PROOF_GATE =
  "verify:discovery-search-engine-wave1" as const;
export const DISCOVERY_SEARCH_ENGINE_WAVE1_OWNER =
  "apps/desktop-ui/src/discovery/DiscoveryDoor.tsx" as const;
export const DISCOVERY_SEARCH_ENGINE_WAVE1_STAMP = "dse1" as const;

export const DISCOVERY_SEARCH_ENGINE_WAVE1_SURFACES = [
  "discovery-door--dse1",
  "discovery-search-engine",
  "discovery-source-plugins",
  "discovery-results-region",
] as const;

export type DiscoverySearchPluginId = "people" | "messages" | "communities";

export type DiscoverySearchPlugin = Readonly<{
  id: DiscoverySearchPluginId;
  label: string;
  description: string;
}>;

/** Local-only sources · remote plugin marketplace Pass not claimed. */
export const DISCOVERY_SEARCH_PLUGINS: ReadonlyArray<DiscoverySearchPlugin> = [
  {
    id: "people",
    label: "People",
    description: "Exact pubkey / local CRM resolve",
  },
  {
    id: "messages",
    label: "Messages",
    description: "On-device message search",
  },
  {
    id: "communities",
    label: "Communities",
    description: "Local group message hits",
  },
] as const;

export const DISCOVERY_SEARCH_PLUGIN_HONESTY =
  "Local sources only · remote search plugin marketplace Pass not claimed · Soft L3 invent not claimed" as const;

export const defaultDiscoverySearchPlugins = (
  surface: "everything" | "add_friend" | "communities",
): ReadonlyArray<DiscoverySearchPluginId> => {
  if (surface === "add_friend") {
    return ["people"];
  }
  if (surface === "communities") {
    return ["communities", "messages"];
  }
  return ["people", "messages", "communities"];
};
