import { describe, expect, it } from "vitest";
import { createRemasterFileTransferWire } from "../private-trust/remaster-file-transfer-wire";
import {
  proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab,
  runQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabSoak,
} from "./quarantine-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

describe("quarantine-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab-prove (G4v)", () => {
  it("refuses empty wire without inventing Pass", async () => {
    const wire = createRemasterFileTransferWire({
      remasterProfileId: "g4v-unit-r",
      peerProfileId: "g4v-unit-p",
    });
    const result = await proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab({
      wire: "",
      quarantine: wire.remasterQuarantine,
      transport: wire.remasterFetchTransport,
    });
    expect(result.ok).toBe(false);
    expect(result.labDidFetch).toBe(false);
    expect(result.discarded).toBe(false);
    expect(result.previewRefused).toBe(false);
    expect(result.exportRefused).toBe(false);
    expect(result.listRefused).toBe(false);
    expect(result.fetchRefused).toBe(false);
    expect(result.discardRefused).toBe(false);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });

  it("fetch discard then refuse preview+export+list+fetch+discard · Pass flags false", async () => {
    const wire = createRemasterFileTransferWire({
      remasterProfileId: "g4v-unit-ok-r",
      peerProfileId: "g4v-unit-ok-p",
    });
    const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 41, 42, 43]);
    const attached = await wire.peerQuarantine.attachBytes({
      fileName: "g4v-unit.png",
      mimeType: "image/png",
      bytes: png,
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) {
      return;
    }
    const sent = proveQuarantineSendPointer({ item: attached.item });
    expect(sent.ok).toBe(true);
    expect(sent.wire).toBeTruthy();
    const result = await proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab({
      wire: sent.wire!,
      quarantine: wire.remasterQuarantine,
      transport: wire.remasterFetchTransport,
    });
    expect(result.ok).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.previewRefused).toBe(true);
    expect(result.exportRefused).toBe(true);
    expect(result.listRefused).toBe(true);
    expect(result.fetchRefused).toBe(true);
    expect(result.discardRefused).toBe(true);
    expect(result.fetchHash).toBe(attached.item.id);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });

  it("lab soak lands without Pass invent", async () => {
    const result = await runQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.previewRefused).toBe(true);
    expect(result.exportRefused).toBe(true);
    expect(result.listRefused).toBe(true);
    expect(result.fetchRefused).toBe(true);
    expect(result.discardRefused).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
