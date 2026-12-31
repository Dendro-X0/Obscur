import { describe, expect, it } from "vitest";
import { createLabQuarantinePorts } from "./lab-quarantine-ports";
import {
  proveQuarantineExportConsent,
  runQuarantineExportConsentLabSoak,
} from "./quarantine-export-consent-prove";

describe("quarantine-export-consent-prove (G4f)", () => {
  it("refuses empty id · Pass flags false", async () => {
    const quarantine = createLabQuarantinePorts({
      profileId: "g4f-a",
      saveAs: () => true,
    });
    const result = await proveQuarantineExportConsent({
      quarantine,
      item: { id: "", fileName: "x.bin", allowSystemOpen: false },
    });
    expect(result.ok).toBe(false);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });

  it("proves consent_required then saved", async () => {
    const quarantine = createLabQuarantinePorts({
      profileId: "g4f-b",
      saveAs: () => true,
    });
    const attached = await quarantine.attachBytes({
      fileName: "shot.png",
      mimeType: "image/png",
      bytes: new Uint8Array([1, 2, 3, 4]),
    });
    expect(attached.ok).toBe(true);
    if (!attached.ok) return;

    const result = await proveQuarantineExportConsent({
      quarantine,
      item: attached.item,
    });
    expect(result.ok).toBe(true);
    expect(result.consentRequiredWithoutConfirm).toBe(true);
    expect(result.savedWithConsent).toBe(true);
    expect(result.productionDhtPass).toBe(false);
  });

  it("soak lands · Pass flags false", async () => {
    const result = await runQuarantineExportConsentLabSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Landed");
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
