import { describe, expect, it } from "vitest";
import { matchThreadHistorySearch } from "./thread-history-search-match";

describe("matchThreadHistorySearch", () => {
  it("matches plaintext and media file names · empty needle → []", () => {
    const rows = [
      { id: "m1", body: "hello vault note" },
      {
        id: "m2",
        body: "",
        attachmentFileName: "sunset-mountain.mp4",
        attachmentMimeType: "video/mp4",
      },
      { id: "m3", body: "unrelated" },
    ];
    expect(matchThreadHistorySearch(rows, "")).toEqual([]);
    expect(matchThreadHistorySearch(rows, "vault").map((h) => h.id)).toEqual(["m1"]);
    expect(matchThreadHistorySearch(rows, "mountain")).toEqual([
      {
        id: "m2",
        kind: "media",
        label: "sunset-mountain.mp4",
      },
    ]);
    expect(matchThreadHistorySearch(rows, "video/mp4")[0]?.kind).toBe("media");
  });
});
