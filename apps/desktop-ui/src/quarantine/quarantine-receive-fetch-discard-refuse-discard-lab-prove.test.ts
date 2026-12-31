import { describe, expect, it } from "vitest";
import { createRemasterFileTransferWire } from "../private-trust/remaster-file-transfer-wire";
import {
  proveQuarantineReceiveFetchDiscardRefuseDiscardLab,
  runQuarantineReceiveFetchDiscardRefuseDiscardLabSoak,
} from "./quarantine-receive-fetch-discard-refuse-discard-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

describe("quarantine-receive-fetch-discard-refuse-discard-lab-prove (G4q)", () => {
  it("refuses empty wire without inventing Pass", async () => {
    const wire = createRemasterFileTransferWire({
      remasterProfileId: "g4q-unit-r",
      peerProfileId: "g4q-unit-p",
    });
    const result = await proveQuarantineReceiveFetchDiscardRefuseDiscardLab({
      wire: "",
      quarantine: wire.remasterQuarantine,
      transport: wire.remasterFetchTransport,
    });
    expect(result.ok).toBe(false);
    expect(result.labDidFetch).toBe(false);
    expect(result.discarded).toBe(false);
    expect(result.discardRefused).toBe(false);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });

  it("fetch discard then refuse second discard · Pass flags false", async () => {
    const wire = createRemasterFileTransferWire({
      remasterProfileId: "g4q-unit-ok-r",
      peerProfileId: "g4q-unit-ok-p",
    });
    const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 191, 192, 193]);
    const attached = await wire.peerQuarantine.attachBytes({
      fileName: "g4q-unit.png",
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
    const result = await proveQuarantineReceiveFetchDiscardRefuseDiscardLab({
      wire: sent.wire!,
      quarantine: wire.remasterQuarantine,
      transport: wire.remasterFetchTransport,
    });
    expect(result.ok).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.discardRefused).toBe(true);
    expect(result.fetchHash).toBe(attached.item.id);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });

  it("lab soak lands without Pass invent", async () => {
    const result = await runQuarantineReceiveFetchDiscardRefuseDiscardLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.discardRefused).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
