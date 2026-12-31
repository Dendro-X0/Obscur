import { describe, expect, it } from "vitest";
import {
  decodeFriendCodeV3,
  encodeFriendCodeV3,
  normalizeQrScanPayload,
  qrScanWaveDInternals,
  resolveQrScanPayload,
  QR_SCAN_WAVE_D_STAMP,
} from "./qr-scan-wave-d";

describe("qr-scan-wave-d", () => {
  it("stamps wave", () => {
    expect(QR_SCAN_WAVE_D_STAMP).toBe("qswd");
  });

  it("round-trips OB3 and rejects expired", () => {
    const pubkey = "f".repeat(64);
    const now = 1_000_000;
    const ob3 = encodeFriendCodeV3({
      pubkey,
      nowUnixMs: now,
      ttlMs: 60_000,
    });
    expect(ob3.startsWith("OB3-")).toBe(true);
    const parts = ob3.split("-");
    expect(parts.length).toBeGreaterThanOrEqual(4);
    const body = parts.slice(2, -1).join("-");
    const codeId = parts[1];
    expect(parts[parts.length - 1]).toBe(
      qrScanWaveDInternals.checksum6(`${body}.${codeId}`),
    );

    const ok = decodeFriendCodeV3(ob3, now + 1_000);
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.pubkey).toBe(pubkey);
      expect(ok.source).toBe("ob3");
    }

    const expired = decodeFriendCodeV3(ob3, now + 120_000);
    expect(expired.ok).toBe(false);
  });

  it("normalizes deep link / card scan payloads", () => {
    expect(normalizeQrScanPayload("  OB2-abc  ")).toBe("OB2-abc");
    expect(normalizeQrScanPayload("obscur://contact?card=xyz")).toBe(
      "obscur://contact?card=xyz",
    );
    expect(normalizeQrScanPayload(`0x${"a".repeat(64)}`)).toBe("a".repeat(64));

    const resolved = resolveQrScanPayload(encodeFriendCodeV3({
      pubkey: "1".repeat(64),
      nowUnixMs: Date.now(),
      ttlMs: 60_000,
    }));
    expect(resolved.ok).toBe(true);
    if (resolved.ok) {
      expect(resolved.pubkey).toBe("1".repeat(64));
    }
  });
});
