import { describe, expect, it } from "vitest";
import {
  fetchRemasterCasBlobByContentHash,
  runFilesFetchByHashLabSoak,
} from "./remaster-cas-fetch-by-hash";
import { createRemasterFileTransferWire } from "./remaster-file-transfer-wire";
import { sha256HexOf } from "./cas-blob-ports";

describe("remaster-cas-fetch-by-hash (G4d)", () => {
  it("refuses empty hash · Pass flags false", async () => {
    const wire = createRemasterFileTransferWire();
    const result = await fetchRemasterCasBlobByContentHash({
      quarantine: wire.remasterQuarantine,
      transport: wire.remasterFetchTransport,
      contentHash: "",
    });
    expect(result.ok).toBe(false);
    expect(result.productionDhtPass).toBe(false);
    expect(result.dhtUnsupportedThisRelease).toBe(true);
  });

  it("fetches peer offer by hash into remaster quarantine", async () => {
    const wire = createRemasterFileTransferWire({
      remasterProfileId: "g4d-a",
      peerProfileId: "g4d-b",
    });
    const bytes = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]);
    const hash = await sha256HexOf(bytes);
    const attached = await wire.peerQuarantine.attachBytes({
      fileName: "tiny.bin",
      mimeType: "application/octet-stream",
      bytes,
    });
    expect(attached.ok).toBe(true);

    const result = await fetchRemasterCasBlobByContentHash({
      quarantine: wire.remasterQuarantine,
      transport: wire.remasterFetchTransport,
      contentHash: hash,
      fileName: "tiny.bin",
      mimeType: "application/octet-stream",
      byteLength: bytes.byteLength,
    });
    expect(result.ok).toBe(true);
    expect(result.verifiedHash).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.itemId).toBe(hash);
  });

  it("soak lands · productionDhtPass false", async () => {
    const result = await runFilesFetchByHashLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.productionDhtPass).toBe(false);
    expect(result.dhtUnsupportedThisRelease).toBe(true);
  });
});
