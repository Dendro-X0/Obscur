/**
 * G4c — local remaster quarantine lifecycle L2.
 * Wire self-send (composer → outbound file) not claimable · ≠ AV · no shell open.
 */

import { createMemoryAppDataFs } from "./appdata-fs";
import { createNativeQuarantinePorts } from "./native-quarantine-ports";

export type G4cLifecycleMatrix = {
  attachPngPersists: boolean;
  reloadListsItem: boolean;
  previewAllowedForPng: boolean;
  exportConsentSaveAs: boolean;
  exePreviewDenied: boolean;
  crossProfileDenied: boolean;
  allowSystemOpenFalse: boolean;
};

export type G4cLifecycleL2Result = Readonly<{
  ok: boolean;
  localQuarantineLifecycleL2Pass: boolean;
  liveWireSelfSendClaimable: false;
  g4WireSelfSendPass: false;
  matrix: G4cLifecycleMatrix;
  reason: string;
}>;

export const runG4cQuarantineLifecycleL2 = async (): Promise<G4cLifecycleL2Result> => {
  const fs = createMemoryAppDataFs();
  const alice = createNativeQuarantinePorts({ profileId: "alice", fs });
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 1, 2, 3]);

  const matrix: G4cLifecycleMatrix = {
    attachPngPersists: false,
    reloadListsItem: false,
    previewAllowedForPng: false,
    exportConsentSaveAs: false,
    exePreviewDenied: false,
    crossProfileDenied: false,
    allowSystemOpenFalse: false,
  };

  const attached = await alice.attachBytes({
    fileName: "self-shot.png",
    mimeType: "image/png",
    bytes: png,
  });
  matrix.attachPngPersists = (
    attached.ok
    && attached.ok === true
    && attached.item.quarantineRelativePath.includes("profiles/alice/quarantine/")
    && fs.files.has(attached.item.quarantineRelativePath)
    && attached.item.allowSystemOpen === false
  );

  const reloaded = createNativeQuarantinePorts({ profileId: "alice", fs });
  const listed = await reloaded.listPending();
  matrix.reloadListsItem = listed.some((row) => row.fileName === "self-shot.png");

  if (attached.ok) {
    const preview = await reloaded.createPreviewObjectUrl(attached.item.id);
    matrix.previewAllowedForPng = preview.ok;
    if (preview.ok) {
      reloaded.revokePreviewObjectUrl(preview.objectUrl);
    }

    const noConsent = await reloaded.exportItem({
      itemId: attached.item.id,
      userConsentConfirmed: false,
    });
    const exported = await reloaded.exportItem({
      itemId: attached.item.id,
      userConsentConfirmed: true,
    });
    matrix.exportConsentSaveAs = (
      noConsent.status === "consent_required"
      && exported.status === "saved"
      && fs.absoluteWrites.size >= 1
    );
  }

  const exe = await alice.attachBytes({
    fileName: "payload.exe",
    mimeType: "application/octet-stream",
    bytes: new Uint8Array([0x4d, 0x5a, 0x00]),
  });
  if (exe.ok) {
    const exePreview = await alice.createPreviewObjectUrl(exe.item.id);
    matrix.exePreviewDenied = (
      exe.item.contentAvailabilityState === "quarantined"
      && exePreview.ok === false
      && exe.item.allowSystemOpen === false
    );
  }

  if (attached.ok) {
    const bob = createNativeQuarantinePorts({ profileId: "bob", fs });
    const bobPreview = await bob.createPreviewObjectUrl(attached.item.id);
    const bobList = await bob.listPending();
    matrix.crossProfileDenied = bobPreview.ok === false && bobList.length === 0;
  }

  matrix.allowSystemOpenFalse = (
    listed.every((row) => row.allowSystemOpen === false)
    && (!exe.ok || exe.item.allowSystemOpen === false)
  );

  const ok = (
    matrix.attachPngPersists
    && matrix.reloadListsItem
    && matrix.previewAllowedForPng
    && matrix.exportConsentSaveAs
    && matrix.exePreviewDenied
    && matrix.crossProfileDenied
    && matrix.allowSystemOpenFalse
  );

  return {
    ok,
    localQuarantineLifecycleL2Pass: ok,
    liveWireSelfSendClaimable: false,
    g4WireSelfSendPass: false,
    matrix,
    reason: ok
      ? "G4c-local quarantine lifecycle L2 Pass · wire self-send not claimable"
      : "G4c-local matrix incomplete · wire self-send not claimable",
  };
};
