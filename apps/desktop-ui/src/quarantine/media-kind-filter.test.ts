import { describe, expect, it } from "vitest";
import {
  classifyMediaKind,
  countMediaByKind,
  filterMediaByKind,
  matchesMediaKindFilter,
} from "./media-kind-filter";

describe("media-kind-filter", () => {
  const items = [
    { id: "a", mimeType: "image/png" },
    { id: "b", mimeType: "application/pdf" },
    { id: "c", mimeType: "image/jpeg" },
    { id: "d", mimeType: null },
  ];

  it("classifies image vs other", () => {
    expect(classifyMediaKind("image/webp")).toBe("image");
    expect(classifyMediaKind("video/mp4")).toBe("other");
    expect(classifyMediaKind("")).toBe("other");
  });

  it("filters and counts", () => {
    expect(filterMediaByKind(items, "image").map((i) => i.id)).toEqual(["a", "c"]);
    expect(filterMediaByKind(items, "other").map((i) => i.id)).toEqual(["b", "d"]);
    expect(countMediaByKind(items)).toEqual({ all: 4, image: 2, other: 2 });
    expect(matchesMediaKindFilter(items[0], "all")).toBe(true);
  });
});
