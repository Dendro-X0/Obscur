import { describe, expect, it } from "vitest";
import { createRemasterFileTransferWire } from "../private-trust/remaster-file-transfer-wire";
import {
  proveQuarantineReceiveFetchLab,
  runQuarantineReceiveFetchLabSoak,
} from "./quarantine-receive-fetch-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

describe("quarantine-receive-fetch-lab-prove (G4j)", () => {
  it("refuses empty wire without inventing Pass", async () => {
    const wire = createRemasterFileTransferWire({
      remasterProfileId: "g4j-unit-r",
      peerProfileId: "g4j-unit-p",
    });
    const result = await proveQuarantineReceiveFetchLab({
      wire: "",
      quarantine: wire.remasterQuarantine,
      transport: wire.remasterFetchTransport,
    });
    expect(result.ok).toBe(false);
    expect(result.labDidFetch).toBe(false);
    expect(result.productionDhtPass).toBe(false);
    expect(result.dhtUnsupportedThisRelease).toBe(true);
  });

  it("handoff → lab fetch into remaster quarantine · Pass false", async () => {
    const wire = createRemasterFileTransferWire({
      remasterProfileId: "g4j-unit-ok-r",
      peerProfileId: "g4j-unit-ok-p",
    });
    const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 51, 52, 53]);
    const attached = await wire.peerQuarantine.attachBytes({
      fileName: "g4j-unit.png",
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
    const result = await proveQuarantineReceiveFetchLab({
      wire: sent.wire!,
      quarantine: wire.remasterQuarantine,
      transport: wire.remasterFetchTransport,
    });
    expect(result.ok).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.fetchHash).toBe(attached.item.id);
    expect(result.productionDhtPass).toBe(false);
    expect(result.liveWireReceiveClaimable).toBe(false);
  });

  it("lab soak lands without Pass invent", async () => {
    const result = await runQuarantineReceiveFetchLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.labDidFetch).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.dhtUnsupportedThisRelease).toBe(true);
  });
});
