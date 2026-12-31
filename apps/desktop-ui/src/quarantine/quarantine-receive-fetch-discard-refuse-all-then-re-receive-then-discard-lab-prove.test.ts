import { describe, expect, it } from "vitest";
import { createRemasterFileTransferWire } from "../private-trust/remaster-file-transfer-wire";
import {
  proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab,
  runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabSoak,
} from "./quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-lab-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

describe("quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-lab-prove (G4x)", () => {
  it("refuses empty wires without inventing Pass", async () => {
    const wire = createRemasterFileTransferWire({
      remasterProfileId: "g4x-unit-r",
      peerProfileId: "g4x-unit-p",
    });
    const result = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab({
      firstWire: "",
      secondWire: "",
      quarantine: wire.remasterQuarantine,
      transport: wire.remasterFetchTransport,
    });
    expect(result.ok).toBe(false);
    expect(result.refusedAll).toBe(false);
    expect(result.cycled).toBe(false);
    expect(result.discarded).toBe(false);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });

  it("refuse-all then re-receive then discard · Pass flags false", async () => {
    const wire = createRemasterFileTransferWire({
      remasterProfileId: "g4x-unit-ok-r",
      peerProfileId: "g4x-unit-ok-p",
    });
    const first = await wire.peerQuarantine.attachBytes({
      fileName: "g4x-unit-a.png",
      mimeType: "image/png",
      bytes: new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 111, 112, 113]),
    });
    const second = await wire.peerQuarantine.attachBytes({
      fileName: "g4x-unit-b.png",
      mimeType: "image/png",
      bytes: new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 121, 122, 123]),
    });
    expect(first.ok).toBe(true);
    expect(second.ok).toBe(true);
    if (!first.ok || !second.ok) {
      return;
    }
    const firstSent = proveQuarantineSendPointer({ item: first.item });
    const secondSent = proveQuarantineSendPointer({ item: second.item });
    expect(firstSent.ok).toBe(true);
    expect(secondSent.ok).toBe(true);
    const result = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab({
      firstWire: firstSent.wire!,
      secondWire: secondSent.wire!,
      quarantine: wire.remasterQuarantine,
      transport: wire.remasterFetchTransport,
    });
    expect(result.ok).toBe(true);
    expect(result.refusedAll).toBe(true);
    expect(result.cycled).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.firstFetchHash).toBe(first.item.id);
    expect(result.secondFetchHash).toBe(second.item.id);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });

  it("lab soak lands without Pass invent", async () => {
    const result = await runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.refusedAll).toBe(true);
    expect(result.cycled).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
