import { describe, expect, it } from "vitest";
import { filterQuarantineItems } from "./filter-quarantine-items";
import type { QuarantineItem } from "./ports";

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

describe("filter-quarantine-items (R76)", () => {
  const items = [
    item({ id: "a", fileName: "photo.png", mimeType: "image/png" }),
    item({ id: "b", fileName: "notes.txt", mimeType: "text/plain" }),
  ];

  it("returns all when query empty", () => {
    expect(filterQuarantineItems(items, " ")).toEqual(items);
  });

  it("filters by fileName", () => {
    expect(filterQuarantineItems(items, "PHOTO")).toEqual([items[0]]);
  });

  it("filters by mimeType", () => {
    expect(filterQuarantineItems(items, "text/plain")).toEqual([items[1]]);
  });
});
