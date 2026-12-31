import { describe, expect, it } from "vitest";
import { createRemasterFileTransferWire } from "../private-trust/remaster-file-transfer-wire";
import {
  proveQuarantineReceiveFetchExportLab,
  runQuarantineReceiveFetchExportLabSoak,
} from "./quarantine-receive-fetch-export-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

describe("quarantine-receive-fetch-export-lab-prove (G4k)", () => {
  it("refuses empty wire without inventing Pass", async () => {
    const wire = createRemasterFileTransferWire({
      remasterProfileId: "g4k-unit-r",
      peerProfileId: "g4k-unit-p",
    });
    const result = await proveQuarantineReceiveFetchExportLab({
      wire: "",
      quarantine: wire.remasterQuarantine,
      transport: wire.remasterFetchTransport,
    });
    expect(result.ok).toBe(false);
    expect(result.labDidFetch).toBe(false);
    expect(result.exportedWithConsent).toBe(false);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });

  it("fetch then export consent · Pass flags false", async () => {
    const wire = createRemasterFileTransferWire({
      remasterProfileId: "g4k-unit-ok-r",
      peerProfileId: "g4k-unit-ok-p",
    });
    const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 71, 72, 73]);
    const attached = await wire.peerQuarantine.attachBytes({
      fileName: "g4k-unit.png",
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
    const result = await proveQuarantineReceiveFetchExportLab({
      wire: sent.wire!,
      quarantine: wire.remasterQuarantine,
      transport: wire.remasterFetchTransport,
    });
    expect(result.ok).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.exportedWithConsent).toBe(true);
    expect(result.fetchHash).toBe(attached.item.id);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });

  it("lab soak lands without Pass invent", async () => {
    const result = await runQuarantineReceiveFetchExportLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.labDidFetch).toBe(true);
    expect(result.exportedWithConsent).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
