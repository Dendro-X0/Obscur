import type { ConfiguredRelayUrlsPorts } from "./configured-relay-urls-ports";

/** Lab — empty kernel relay list. */
export const createLabConfiguredRelayUrlsPorts = (): ConfiguredRelayUrlsPorts => ({
  listConfigured: async () => [],
});
