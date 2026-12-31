import { describe, expect, it } from "vitest";
import type { PrivateTrustMessageRow } from "./ports";
import {
  collectThreadMediaGalleryItems,
  findThreadMessageIdForAttachment,
} from "./collect-thread-media-gallery-items";

const msg = (
  id: string,
  attachment?: PrivateTrustMessageRow["attachment"],
): PrivateTrustMessageRow => ({
  id,
  conversationId: "peer",
  body: attachment ? `file:${attachment.fileName}` : "hi",
  direction: "out",
  sentAtUnixMs: 1,
  deliveryStatus: "accepted",
  attachment,
});

describe("collectThreadMediaGalleryItems · MGD1", () => {
  it("dedupes quarantine ids and maps kinds", () => {
    const items = collectThreadMediaGalleryItems({
      messages: [
        msg("m1", {
          quarantineItemId: "abc",
          fileName: "a.png",
          mimeType: "image/png",
          contentAvailabilityState: "available",
          byteLength: 10,
        }),
        msg("m2", {
          quarantineItemId: "ABC",
          fileName: "a-dup.png",
          mimeType: "image/png",
          contentAvailabilityState: "available",
          byteLength: 10,
        }),
        msg("m3", {
          quarantineItemId: "vid1",
          fileName: "clip.mp4",
          mimeType: "video/mp4",
          contentAvailabilityState: "quarantined",
          byteLength: 20,
        }),
        msg("m4"),
      ],
      previewByItemId: { abc: "blob:preview-a" },
    });
    expect(items).toHaveLength(2);
    expect(items[0]).toMatchObject({
      id: "abc",
      kind: "image",
      previewUrl: "blob:preview-a",
      allowPreview: true,
    });
    expect(items[1]).toMatchObject({
      id: "vid1",
      kind: "video",
      allowPreview: false,
    });
  });

  it("finds message id for attachment", () => {
    const messages = [
      msg("m9", {
        quarantineItemId: "hash-9",
        fileName: "x.pdf",
        mimeType: "application/pdf",
        contentAvailabilityState: "available",
        byteLength: 1,
      }),
    ];
    expect(findThreadMessageIdForAttachment(messages, "HASH-9")).toBe("m9");
    expect(findThreadMessageIdForAttachment(messages, "missing")).toBeNull();
  });
});
