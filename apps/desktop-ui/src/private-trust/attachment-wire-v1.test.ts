import { describe, expect, it } from "vitest";
import {
  ATTACHMENT_WIRE_V1_PREFIX,
  attachmentWirePreview,
  decodeAttachmentWireV1,
  encodeAttachmentWireV1,
} from "./attachment-wire-v1";

describe("attachment-wire-v1", () => {
  it("roundtrips encode/decode", () => {
    const attachment = {
      quarantineItemId: "deadbeef".repeat(8),
      fileName: "shot.png",
      mimeType: "image/png",
      contentAvailabilityState: "available" as const,
      byteLength: 42,
    };
    const wire = encodeAttachmentWireV1(attachment);
    expect(wire.startsWith(ATTACHMENT_WIRE_V1_PREFIX)).toBe(true);
    expect(decodeAttachmentWireV1(wire)).toEqual(attachment);
    expect(attachmentWirePreview(attachment)).toBe("Attachment: shot.png");
  });

  it("returns null for ordinary plaintext", () => {
    expect(decodeAttachmentWireV1("hello")).toBeNull();
  });
});
