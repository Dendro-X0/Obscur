/**
 * R65 — GroupsDoor search wrapper over MessageSearchPorts.
 * Prefers source=group hits · falls back to full corpus · ≠ Soft L3 invent · ≠ multiparty sync Pass · ≠ FTS invent.
 */

import type { MessageSearchHit, MessageSearchPorts } from "../search/message-search-ports";

export const createGroupPreferringMessageSearchPorts = (
  ports: MessageSearchPorts,
): MessageSearchPorts => ({
  search: async (query, limit = 50) => {
    const rows = await ports.search(query, limit);
    const groupHits = rows.filter(
      (row) => row.source.trim().toLowerCase() === "group",
    );
    if (groupHits.length > 0) {
      return groupHits.slice(0, limit);
    }
    return rows.slice(0, limit);
  },
});

export const isGroupSearchHit = (hit: MessageSearchHit): boolean => (
  hit.source.trim().toLowerCase() === "group"
);
