import { afterEach, describe, expect, it } from "vitest";
import {
  clearDiscoverySearchHistory,
  DISCOVERY_SEARCH_HISTORY_MAX,
  getDiscoverySearchHistoryStorageKey,
  pushDiscoverySearchHistory,
  readDiscoverySearchHistory,
  removeDiscoverySearchHistoryEntry,
} from "./discovery-search-history";

const memoryStorage = (): Storage => {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    key(index: number) {
      return [...map.keys()][index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
  };
};

describe("discovery-search-history", () => {
  const profileId = "hist-l1";
  let storage: Storage;

  afterEach(() => {
    clearDiscoverySearchHistory(profileId, storage);
  });

  it("pushes · dedupes · caps · removes · clears per profile", () => {
    storage = memoryStorage();
    expect(getDiscoverySearchHistoryStorageKey(profileId)).toContain(profileId);

    let rows = pushDiscoverySearchHistory(profileId, "  OBSCUR-AAA  ", storage, 100);
    expect(rows).toEqual([{ query: "OBSCUR-AAA", atUnixMs: 100 }]);

    rows = pushDiscoverySearchHistory(profileId, "obscur-aaa", storage, 200);
    expect(rows).toHaveLength(1);
    expect(rows[0]?.query).toBe("obscur-aaa");
    expect(rows[0]?.atUnixMs).toBe(200);

    rows = pushDiscoverySearchHistory(profileId, "friend bob", storage, 300);
    expect(rows.map((row) => row.query)).toEqual(["friend bob", "obscur-aaa"]);

    for (let i = 0; i < DISCOVERY_SEARCH_HISTORY_MAX + 4; i += 1) {
      rows = pushDiscoverySearchHistory(profileId, `q-${i}`, storage, 400 + i);
    }
    expect(rows).toHaveLength(DISCOVERY_SEARCH_HISTORY_MAX);
    expect(rows[0]?.query).toBe(`q-${DISCOVERY_SEARCH_HISTORY_MAX + 3}`);

    rows = removeDiscoverySearchHistoryEntry(profileId, rows[0]!.query, storage);
    expect(rows).toHaveLength(DISCOVERY_SEARCH_HISTORY_MAX - 1);
    expect(readDiscoverySearchHistory(profileId, storage)).toEqual(rows);

    clearDiscoverySearchHistory(profileId, storage);
    expect(readDiscoverySearchHistory(profileId, storage)).toEqual([]);
  });

  it("isolates history by profile id", () => {
    storage = memoryStorage();
    pushDiscoverySearchHistory("alice", "alice-query", storage, 1);
    pushDiscoverySearchHistory("bob", "bob-query", storage, 2);
    expect(readDiscoverySearchHistory("alice", storage).map((row) => row.query))
      .toEqual(["alice-query"]);
    expect(readDiscoverySearchHistory("bob", storage).map((row) => row.query))
      .toEqual(["bob-query"]);
    clearDiscoverySearchHistory("alice", storage);
    clearDiscoverySearchHistory("bob", storage);
  });
});
