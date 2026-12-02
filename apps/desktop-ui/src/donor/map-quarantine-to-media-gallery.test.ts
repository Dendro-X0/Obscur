import { describe, expect, it } from "vitest";
import type { QuarantineItem } from "../quarantine/ports";
import { mapQuarantineItemsToMediaGallery } from "./map-quarantine-to-media-gallery";

const item = (partial: Partial<QuarantineItem> & Pick<QuarantineItem, "id" | "mimeType">): QuarantineItem => ({
  profileId: "lab",
  fileName: partial.fileName ?? "file.bin",
  byteLength: 12,
  contentAvailabilityState: partial.contentAvailabilityState ?? "available",
  quarantineRelativePath: "profiles/lab/quarantine/abc",
  allowPreview: partial.allowPreview ?? true,
  allowSystemOpen: false,
  attachedAtUnixMs: 1,
  ...partial,
});

describe("mapQuarantineItemsToMediaGallery", () => {
  it("maps mime kinds and preview gate", () => {
    const rows = mapQuarantineItemsToMediaGallery([
      item({ id: "1", mimeType: "image/png", fileName: "a.png" }),
      item({
        id: "2",
        mimeType: "video/mp4",
        fileName: "b.mp4",
        contentAvailabilityState: "quarantined",
        allowPreview: false,
      }),
      item({ id: "3", mimeType: "application/pdf", fileName: "c.pdf" }),
    ]);
    expect(rows[0]?.kind).toBe("image");
    expect(rows[0]?.allowPreview).toBe(true);
    expect(rows[1]?.kind).toBe("video");
    expect(rows[1]?.allowPreview).toBe(false);
    expect(rows[2]?.kind).toBe("other");
  });
});
