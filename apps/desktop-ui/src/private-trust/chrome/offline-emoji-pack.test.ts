import { describe, expect, it } from "vitest";
import {
  filterOfflineEmojiCatalog,
  listOfflineEmojiByCategory,
  OFFLINE_EMOJI_RECENT_STORAGE_KEY,
  OFFLINE_QUICK_EMOJI_ENTRIES,
  OFFLINE_UNICODE_EMOJI_CATALOG,
  pushOfflineEmojiRecent,
  readOfflineEmojiRecent,
} from "./offline-emoji-pack";

describe("offline-emoji-pack", () => {
  it("ships a non-empty offline unicode catalog with categories", () => {
    expect(OFFLINE_UNICODE_EMOJI_CATALOG.length).toBeGreaterThan(100);
    expect(OFFLINE_UNICODE_EMOJI_CATALOG.some((row) => row.category === "smileys")).toBe(true);
    expect(OFFLINE_UNICODE_EMOJI_CATALOG.some((row) => row.category === "food")).toBe(true);
    expect(OFFLINE_QUICK_EMOJI_ENTRIES).toHaveLength(5);
  });

  it("filters by keyword without network", () => {
    const hits = filterOfflineEmojiCatalog(OFFLINE_UNICODE_EMOJI_CATALOG, "pizza");
    expect(hits.some((row) => row.glyph === "🍕")).toBe(true);
  });

  it("lists recent glyphs ahead of empty recent", () => {
    expect(listOfflineEmojiByCategory("recent", [])).toEqual([]);
    expect(listOfflineEmojiByCategory("recent", ["👍"])[0]?.glyph).toBe("👍");
  });

  it("persists recent glyphs in storage", () => {
    const store = new Map<string, string>();
    const storage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
    };
    expect(readOfflineEmojiRecent(storage)).toEqual([]);
    expect(pushOfflineEmojiRecent("🔥", storage)[0]).toBe("🔥");
    expect(pushOfflineEmojiRecent("👍", storage).slice(0, 2)).toEqual(["👍", "🔥"]);
    expect(store.get(OFFLINE_EMOJI_RECENT_STORAGE_KEY)).toContain("👍");
  });
});
