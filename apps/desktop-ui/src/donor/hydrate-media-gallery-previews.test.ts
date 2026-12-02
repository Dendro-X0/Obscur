import { describe, expect, it, vi } from "vitest";
import type { QuarantineItem, QuarantinePorts } from "../quarantine/ports";
import { hydrateMediaGalleryPreviews } from "./hydrate-media-gallery-previews";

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

const ports = (overrides?: Partial<QuarantinePorts>): QuarantinePorts => ({
  profileId: "lab",
  listPending: async () => [],
  attachBytes: async () => ({ ok: false, reason: "unused" }),
  createPreviewObjectUrl: async () => ({ ok: false, reason: "preview_denied" }),
  revokePreviewObjectUrl: vi.fn(),
  exportItem: async () => ({ status: "cancelled" }),
  discardItem: async () => ({ ok: false, reason: "not_found" }),
  hasItem: async () => false,
  readBytesById: async () => null,
  ...overrides,
});

describe("hydrateMediaGalleryPreviews", () => {
  it("attaches preview URLs for allowPreview items and revokes on dispose", async () => {
    const revoke = vi.fn();
    const create = vi.fn(async (id: string) => (
      id === "img"
        ? { ok: true as const, objectUrl: "blob:preview-img" }
        : { ok: false as const, reason: "preview_denied" as const }
    ));
    const result = await hydrateMediaGalleryPreviews(
      ports({ createPreviewObjectUrl: create, revokePreviewObjectUrl: revoke }),
      [
        item({ id: "img", mimeType: "image/png", fileName: "a.png" }),
        item({
          id: "lock",
          mimeType: "image/png",
          fileName: "b.png",
          allowPreview: false,
          contentAvailabilityState: "quarantined",
        }),
      ],
    );
    expect(create).toHaveBeenCalledTimes(1);
    expect(create).toHaveBeenCalledWith("img");
    expect(result.items[0]?.previewUrl).toBe("blob:preview-img");
    expect(result.items[1]?.previewUrl).toBeNull();
    result.revokeAll();
    expect(revoke).toHaveBeenCalledWith("blob:preview-img");
  });
});
