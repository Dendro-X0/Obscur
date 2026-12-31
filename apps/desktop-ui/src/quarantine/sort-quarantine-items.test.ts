import { describe, expect, it } from "vitest";
import type { QuarantineItem } from "./ports";
import {
  nextQuarantineListSort,
  sortQuarantineItems,
} from "./sort-quarantine-items";

const item = (
  partial: Partial<QuarantineItem> & Pick<QuarantineItem, "id" | "fileName">,
): QuarantineItem => ({
  profileId: "default",
  mimeType: "application/octet-stream",
  byteLength: 1,
  contentAvailabilityState: "available",
  allowPreview: true,
  allowSystemOpen: false,
  quarantineRelativePath: "",
  attachedAtUnixMs: 0,
  ...partial,
});

describe("sort-quarantine-items (R95)", () => {
  const items = [
    item({ id: "a", fileName: "zeta.png", attachedAtUnixMs: 10 }),
    item({ id: "b", fileName: "alpha.png", attachedAtUnixMs: 30 }),
    item({ id: "c", fileName: "mid.png", attachedAtUnixMs: 20 }),
  ];

  it("sorts name-asc", () => {
    expect(sortQuarantineItems(items, "name-asc").map((r) => r.fileName)).toEqual([
      "alpha.png",
      "mid.png",
      "zeta.png",
    ]);
  });

  it("sorts oldest", () => {
    expect(sortQuarantineItems(items, "oldest").map((r) => r.attachedAtUnixMs)).toEqual([
      10, 20, 30,
    ]);
  });

  it("cycles sort modes", () => {
    expect(nextQuarantineListSort("newest")).toBe("oldest");
    expect(nextQuarantineListSort("oldest")).toBe("name-asc");
  });
});
