import { describe, expect, it } from "vitest";
import {
  CONTINUITY_PAIRING_OFFER_FORMAT,
  acceptContinuityPairingOffer,
  createContinuityPairingOffer,
  parseContinuityPairingOffer,
} from "./continuity-pairing";

describe("continuity-pairing (R6b)", () => {
  it("creates offer with format + 6-digit code", () => {
    const r = createContinuityPairingOffer({
      publicKeyHexHint: "aa".repeat(32),
      inventoryHashes: ["h1"],
      nowUnixMs: 1_000,
    });
    expect(r.ok).toBe(true);
    expect(r.session?.transferCode).toMatch(/^\d{6}$/);
    expect(r.session?.phase).toBe("offering");
    const parsed = parseContinuityPairingOffer(r.session!.offerJson);
    expect(parsed?.format).toBe(CONTINUITY_PAIRING_OFFER_FORMAT);
    expect(parsed?.inventoryHashes).toEqual(["h1"]);
  });

  it("refuses missing pubkey", () => {
    const r = createContinuityPairingOffer({ publicKeyHexHint: "  " });
    expect(r.ok).toBe(false);
    expect(r.reasonCode).toBe("missing_pubkey");
  });

  it("accepts matching code", () => {
    const created = createContinuityPairingOffer({
      publicKeyHexHint: "bb".repeat(32),
      nowUnixMs: 2_000,
    });
    expect(created.ok).toBe(true);
    const session = created.session!;
    const accepted = acceptContinuityPairingOffer({
      offerJson: session.offerJson,
      transferCode: session.transferCode,
      localPublicKeyHexHint: "cc".repeat(32),
      nowUnixMs: 3_000,
    });
    expect(accepted.ok).toBe(true);
    expect(accepted.session?.phase).toBe("complete");
    expect(accepted.session?.peerPublicKeyHexHint).toBe("cc".repeat(32));
  });

  it("rejects wrong code / expired", () => {
    const created = createContinuityPairingOffer({
      publicKeyHexHint: "dd".repeat(32),
      nowUnixMs: 10_000,
      ttlMs: 100,
    });
    const session = created.session!;
    expect(
      acceptContinuityPairingOffer({
        offerJson: session.offerJson,
        transferCode: "000000",
        localPublicKeyHexHint: "ee".repeat(32),
        nowUnixMs: 10_050,
      }).reasonCode,
    ).toBe("wrong_code");
    expect(
      acceptContinuityPairingOffer({
        offerJson: session.offerJson,
        transferCode: session.transferCode,
        localPublicKeyHexHint: "ee".repeat(32),
        nowUnixMs: 10_200,
      }).reasonCode,
    ).toBe("expired");
  });
});
