/**
 * Discovery search history — device-local, profile-scoped.
 * ≠ Soft L3 invent · ≠ relay suggest Pass · ≠ Tor Verified.
 */

export const DISCOVERY_SEARCH_HISTORY_STORAGE_PREFIX = "obscur.discovery.search-history.v1";
export const DISCOVERY_SEARCH_HISTORY_MAX = 12;

export type DiscoverySearchHistoryEntry = Readonly<{
  query: string;
  atUnixMs: number;
}>;

export const getDiscoverySearchHistoryStorageKey = (profileId: string): string => (
  `${DISCOVERY_SEARCH_HISTORY_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const normalizeQuery = (query: string): string => query.trim().replace(/\s+/g, " ");

export const readDiscoverySearchHistory = (
  profileId: string,
  storage: Pick<Storage, "getItem"> | null | undefined = (
    typeof window === "undefined" ? null : window.localStorage
  ),
): ReadonlyArray<DiscoverySearchHistoryEntry> => {
  if (!storage) {
    return [];
  }
  try {
    const raw = storage.getItem(getDiscoverySearchHistoryStorageKey(profileId));
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .flatMap((row): DiscoverySearchHistoryEntry[] => {
        if (!row || typeof row !== "object") {
          return [];
        }
        const query = typeof (row as { query?: unknown }).query === "string"
          ? normalizeQuery((row as { query: string }).query)
          : "";
        const atUnixMs = typeof (row as { atUnixMs?: unknown }).atUnixMs === "number"
          ? (row as { atUnixMs: number }).atUnixMs
          : 0;
        if (!query) {
          return [];
        }
        return [{ query, atUnixMs }];
      })
      .slice(0, DISCOVERY_SEARCH_HISTORY_MAX);
  } catch {
    return [];
  }
};

const writeHistory = (
  profileId: string,
  entries: ReadonlyArray<DiscoverySearchHistoryEntry>,
  storage: Pick<Storage, "setItem">,
): void => {
  try {
    storage.setItem(
      getDiscoverySearchHistoryStorageKey(profileId),
      JSON.stringify(entries.slice(0, DISCOVERY_SEARCH_HISTORY_MAX)),
    );
  } catch {
    // Storage full / blocked — ignore.
  }
};

export const pushDiscoverySearchHistory = (
  profileId: string,
  query: string,
  storage: Pick<Storage, "getItem" | "setItem"> | null | undefined = (
    typeof window === "undefined" ? null : window.localStorage
  ),
  nowUnixMs: number = Date.now(),
): ReadonlyArray<DiscoverySearchHistoryEntry> => {
  const normalized = normalizeQuery(query);
  if (!normalized || !storage) {
    return readDiscoverySearchHistory(profileId, storage);
  }
  const prev = readDiscoverySearchHistory(profileId, storage)
    .filter((row) => row.query.toLowerCase() !== normalized.toLowerCase());
  const next: ReadonlyArray<DiscoverySearchHistoryEntry> = [
    { query: normalized, atUnixMs: nowUnixMs },
    ...prev,
  ].slice(0, DISCOVERY_SEARCH_HISTORY_MAX);
  writeHistory(profileId, next, storage);
  return next;
};

export const removeDiscoverySearchHistoryEntry = (
  profileId: string,
  query: string,
  storage: Pick<Storage, "getItem" | "setItem"> | null | undefined = (
    typeof window === "undefined" ? null : window.localStorage
  ),
): ReadonlyArray<DiscoverySearchHistoryEntry> => {
  if (!storage) {
    return [];
  }
  const needle = normalizeQuery(query).toLowerCase();
  const next = readDiscoverySearchHistory(profileId, storage)
    .filter((row) => row.query.toLowerCase() !== needle);
  writeHistory(profileId, next, storage);
  return next;
};

export const clearDiscoverySearchHistory = (
  profileId: string,
  storage: Pick<Storage, "removeItem"> | null | undefined = (
    typeof window === "undefined" ? null : window.localStorage
  ),
): void => {
  if (!storage) {
    return;
  }
  try {
    storage.removeItem(getDiscoverySearchHistoryStorageKey(profileId));
  } catch {
    // ignore
  }
};
