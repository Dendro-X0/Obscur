import { describe, expect, it } from "vitest";
import { createLabQuarantinePorts } from "./lab-quarantine-ports";
import {
  proveQuarantineSendPointer,
  runQuarantineSendPointerLabSoak,
} from "./quarantine-send-pointer-prove";

describe("quarantine-send-pointer-prove (G4g)", () => {
  it("refuses bad id · Pass flags false", () => {
    const result = proveQuarantineSendPointer({
      item: {
        id: "",
        fileName: "x.bin",
        mimeType: "application/octet-stream",
        contentAvailabilityState: "available",
        byteLength: 1,
        allowSystemOpen: false,
      },
    });
    expect(result.ok).toBe(false);
    expect(result.productionDhtPass).toBe(false);
    expect(result.liveWireSelfSendClaimable).toBe(false);
  });

  it("proves att-v1 roundtrip from attached item", async () => {
    const quarantine = createLabQuarantinePorts({
      profileId: "g4g-a",
      saveAs: () => true,
    });
    const attached = await quarantine.attachBytes({
      fileName: "shot.png",
      mimeType: "image/png",
      bytes: new Uint8Array([1, 2, 3, 4, 5]),
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) return;

    const result = proveQuarantineSendPointer({ item: attached.item });
    expect(result.ok).toBe(true);
    expect(result.wire).toContain("obscur-att-v1:");
    expect(result.attachment?.quarantineItemId).toBe(attached.item.id);
    expect(result.liveWireSelfSendClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", async () => {
    const result = await runQuarantineSendPointerLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.productionDhtPass).toBe(false);
    expect(result.liveWireSelfSendClaimable).toBe(false);
  });
});
