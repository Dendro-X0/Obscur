import { describe, expect, it } from "vitest";
import {
  createRemasterFileTransferWire,
  runRemasterFileTransferWireSoak,
} from "./remaster-file-transfer-wire";

describe("G4-core remaster file transfer wire", () => {
  it("flags DHT unsupported · productionDhtPass false", () => {
    const wire = createRemasterFileTransferWire();
    expect(wire.productionDhtPass).toBe(false);
    expect(wire.dhtUnsupportedThisRelease).toBe(true);
    expect(wire.remasterFetchTransport).toBeTruthy();
  });

  it("peer offer → remaster fetch soak · DHT unsupported", async () => {
    const result = await runRemasterFileTransferWireSoak();
    expect(result.ok).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.dhtUnsupportedThisRelease).toBe(true);
    expect(result.remasterFetchOk).toBe(true);
    expect(result.hashVerified).toBe(true);
    expect(result.remasterPreviewOk).toBe(true);
    expect(result.detail).toContain("DHT unsupported");
  });
});
