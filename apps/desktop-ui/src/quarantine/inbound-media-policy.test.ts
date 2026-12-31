import { describe, expect, it } from "vitest";
import {
  evaluateInboundMediaPolicy,
  INBOUND_MEDIA_DEFAULT_MAX_BYTES,
} from "./inbound-media-policy";

describe("evaluateInboundMediaPolicy (M1d / S1 parity)", () => {
  it("allows common preview-safe image and video MIME types", () => {
    expect(evaluateInboundMediaPolicy({ mimeType: "image/png", fileName: "a.png" })).toEqual({
      ok: true,
      action: "allow_preview",
    });
    expect(evaluateInboundMediaPolicy({ mimeType: "image/jpeg; charset=binary", fileName: "a.jpg" }).ok).toBe(true);
    expect(evaluateInboundMediaPolicy({ mimeType: "video/mp4", fileName: "clip.mp4" }).ok).toBe(true);
  });

  it("denies SVG / HTML / executable by extension", () => {
    expect(evaluateInboundMediaPolicy({
      mimeType: "image/png",
      fileName: "payload.svg",
    })).toMatchObject({ ok: false, reason: "deny_extension" });

    expect(evaluateInboundMediaPolicy({
      mimeType: "application/octet-stream",
      fileName: "setup.exe",
    })).toMatchObject({ ok: false, reason: "deny_extension" });
  });

  it("denies oversized payloads", () => {
    expect(evaluateInboundMediaPolicy({
      mimeType: "image/png",
      fileName: "big.png",
      byteLength: INBOUND_MEDIA_DEFAULT_MAX_BYTES + 1,
    })).toMatchObject({ ok: false, reason: "too_large" });
  });
});
