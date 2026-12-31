import { describe, expect, it } from "vitest";
import { createLabQuarantinePorts } from "./lab-quarantine-ports";
import {
  proveQuarantineReceiveFetchHandoff,
  runQuarantineReceiveFetchHandoffLabSoak,
} from "./quarantine-receive-fetch-handoff-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

describe("quarantine-receive-fetch-handoff-prove (G4i)", () => {
  it("refuses empty wire · Pass flags false · did not fetch", () => {
    const result = proveQuarantineReceiveFetchHandoff({ wire: "" });
    expect(result.ok).toBe(false);
    expect(result.didNotFetch).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.liveWireReceiveClaimable).toBe(false);
  });

  it("handoffs send-proved wire to fetch hash · did not fetch", async () => {
    const quarantine = createLabQuarantinePorts({
      profileId: "g4i-a",
      saveAs: () => true,
    });
    const attached = await quarantine.attachBytes({
      fileName: "handoff.png",
      mimeType: "image/png",
      bytes: new Uint8Array([1, 2, 3, 4, 5, 6]),
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) return;

    const sent = proveQuarantineSendPointer({ item: attached.item });
    expect(sent.ok).toBe(true);

    const handoff = proveQuarantineReceiveFetchHandoff({ wire: sent.wire! });
    expect(handoff.ok).toBe(true);
    expect(handoff.fetchHash).toBe(attached.item.id);
    expect(handoff.didNotFetch).toBe(true);
    expect(handoff.productionDhtPass).toBe(false);
    expect(handoff.liveWireReceiveClaimable).toBe(false);
  });

  it("soak lands · Pass flags false · did not fetch", async () => {
    const result = await runQuarantineReceiveFetchHandoffLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.didNotFetch).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.liveWireReceiveClaimable).toBe(false);
  });
});
