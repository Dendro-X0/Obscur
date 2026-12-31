import { describe, expect, it } from "vitest";
import { encodeAttachmentWireV1 } from "../private-trust/attachment-wire-v1";
import { createLabQuarantinePorts } from "./lab-quarantine-ports";
import {
  proveQuarantineReceivePointer,
  runQuarantineReceivePointerLabSoak,
} from "./quarantine-receive-pointer-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";

describe("quarantine-receive-pointer-prove (G4h)", () => {
  it("refuses empty wire · Pass flags false", () => {
    const result = proveQuarantineReceivePointer({ wire: "" });
    expect(result.ok).toBe(false);
    expect(result.productionDhtPass).toBe(false);
    expect(result.liveWireReceiveClaimable).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });

  it("refuses invalid wire · Pass flags false", () => {
    const result = proveQuarantineReceivePointer({ wire: "not-a-pointer" });
    expect(result.ok).toBe(false);
    expect(result.liveWireReceiveClaimable).toBe(false);
  });

  it("decodes send-proved wire · Pass flags false", async () => {
    const quarantine = createLabQuarantinePorts({
      profileId: "g4h-a",
      saveAs: () => true,
    });
    const attached = await quarantine.attachBytes({
      fileName: "recv.png",
      mimeType: "image/png",
      bytes: new Uint8Array([9, 8, 7, 6, 5]),
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) return;

    const sent = proveQuarantineSendPointer({ item: attached.item });
    expect(sent.ok).toBe(true);
    expect(sent.wire).toBeTruthy();

    const received = proveQuarantineReceivePointer({ wire: sent.wire! });
    expect(received.ok).toBe(true);
    expect(received.attachment?.quarantineItemId).toBe(attached.item.id);
    expect(received.attachment?.fileName).toBe("recv.png");
    expect(received.liveWireReceiveClaimable).toBe(false);
    expect(received.productionDhtPass).toBe(false);
  });

  it("accepts hand-built att-v1 wire · Pass flags false", () => {
    const id = "ab".repeat(16);
    const wire = encodeAttachmentWireV1({
      quarantineItemId: id,
      fileName: "hand.bin",
      mimeType: "application/octet-stream",
      contentAvailabilityState: "quarantined",
      byteLength: 42,
    });
    const result = proveQuarantineReceivePointer({ wire });
    expect(result.ok).toBe(true);
    expect(result.attachment?.quarantineItemId).toBe(id);
    expect(result.attachment?.byteLength).toBe(42);
    expect(result.liveWireReceiveClaimable).toBe(false);
  });

  it("soak lands · Pass flags false", async () => {
    const result = await runQuarantineReceivePointerLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.productionDhtPass).toBe(false);
    expect(result.liveWireReceiveClaimable).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
