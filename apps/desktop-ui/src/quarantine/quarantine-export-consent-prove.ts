/**
 * G4f — Quarantine export-consent prove (refuse without · save with).
 * allowSystemOpen always false · productionDhtPass always false · ≠ AV invent.
 */

import { createLabQuarantinePorts, type QuarantineItem, type QuarantinePorts } from "./index";

export type ProveQuarantineExportConsentResult = Readonly<{
  ok: boolean;
  productionDhtPass: false;
  allowSystemOpen: false;
  consentRequiredWithoutConfirm: boolean;
  savedWithConsent: boolean;
  detail: string;
}>;

/** Prove export gate: consent_required then saved · ≠ AV / DHT invent. */
export const proveQuarantineExportConsent = async (params: Readonly<{
  quarantine: QuarantinePorts;
  item: Pick<QuarantineItem, "id" | "fileName" | "allowSystemOpen">;
}>): Promise<ProveQuarantineExportConsentResult> => {
  const itemId = params.item.id.trim();
  if (!itemId) {
    return {
      ok: false,
      productionDhtPass: false,
      allowSystemOpen: false,
      consentRequiredWithoutConfirm: false,
      savedWithConsent: false,
      detail: "Quarantine item required · AV invent not claimed · productionDhtPass false",
    };
  }

  if (params.item.allowSystemOpen !== false) {
    return {
      ok: false,
      productionDhtPass: false,
      allowSystemOpen: false,
      consentRequiredWithoutConfirm: false,
      savedWithConsent: false,
      detail: "allowSystemOpen must stay false · AV invent not claimed · productionDhtPass false",
    };
  }

  const noConsent = await params.quarantine.exportItem({
    itemId,
    userConsentConfirmed: false,
  });
  const consentRequiredWithoutConfirm = noConsent.status === "consent_required";

  const withConsent = await params.quarantine.exportItem({
    itemId,
    userConsentConfirmed: true,
  });
  const savedWithConsent = withConsent.status === "saved";

  const ok = consentRequiredWithoutConfirm && savedWithConsent;

  return {
    ok,
    productionDhtPass: false,
    allowSystemOpen: false,
    consentRequiredWithoutConfirm,
    savedWithConsent,
    detail: ok
      ? `Export consent proved · ${params.item.fileName} · AV invent not claimed · productionDhtPass false · ≠ system auto-open`
      : `Export consent incomplete · AV invent not claimed · productionDhtPass false · ≠ system auto-open`,
  };
};

export type QuarantineExportConsentSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  productionDhtPass: false;
  allowSystemOpen: false;
  detail: string;
}>;

/** Lab soak: attach → prove consent gate · Pass flags stay false. */
export const runQuarantineExportConsentLabSoak = async (): Promise<QuarantineExportConsentSoakResult> => {
  const quarantine = createLabQuarantinePorts({
    profileId: "g4f-export",
    saveAs: () => true,
  });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 12, 13, 14]);
  const attached = await quarantine.attachBytes({
    fileName: "g4f-consent.png",
    mimeType: "image/png",
    bytes: png,
  });

  if (!attached.ok) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      allowSystemOpen: false,
      detail: "Attach failed · AV invent not claimed · productionDhtPass false",
    };
  }

  const proved = await proveQuarantineExportConsent({
    quarantine,
    item: attached.item,
  });

  if (!proved.ok || proved.productionDhtPass !== false || proved.allowSystemOpen !== false) {
    return {
      ok: false,
      classification: "Blocked",
      productionDhtPass: false,
      allowSystemOpen: false,
      detail: proved.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    productionDhtPass: false,
    allowSystemOpen: false,
    detail: proved.detail,
  };
};
