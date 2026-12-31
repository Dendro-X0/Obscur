import { describe, expect, it } from "vitest";
import { sha256HexOf } from "./cas-blob-ports";
import {
  resolveRemasterCasOfferHash,
  runFilesOfferByHashLabSoak,
} from "./remaster-cas-offer-by-hash";
import { createRemasterFileTransferWire } from "./remaster-file-transfer-wire";

describe("remaster-cas-offer-by-hash (G4e)", () => {
  it("refuses bad id · Pass flags false", async () => {
    const wire = createRemasterFileTransferWire();
    const result = await resolveRemasterCasOfferHash({
      quarantine: wire.remasterQuarantine,
      item: { id: "", fileName: "x.bin" },
    });
    expect(result.ok).toBe(false);
    expect(result.productionDhtPass).toBe(false);
    expect(result.dhtUnsupportedThisRelease).toBe(true);
  });

  it("resolves local attach as shareable offer hash", async () => {
    const wire = createRemasterFileTransferWire({
      remasterProfileId: "g4e-a",
      peerProfileId: "g4e-b",
    });
    const bytes = new Uint8Array([9, 8, 7, 6, 5, 4, 3, 2]);
    const hash = await sha256HexOf(bytes);
    const attached = await wire.remasterQuarantine.attachBytes({
      fileName: "offer.bin",
      mimeType: "application/octet-stream",
      bytes,
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) return;

    const result = await resolveRemasterCasOfferHash({
      quarantine: wire.remasterQuarantine,
      item: attached.item,
    });
    expect(result.ok).toBe(true);
    expect(result.contentHash).toBe(hash);
    expect(result.productionDhtPass).toBe(false);
  });

  it("soak lands · productionDhtPass false", async () => {
    const result = await runFilesOfferByHashLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.productionDhtPass).toBe(false);
    expect(result.dhtUnsupportedThisRelease).toBe(true);
  });
});
