/**
 * R6c — local dual-profile Continuity L2 (file + M4 transfer carriers).
 * No private-DC operator URL required · ≠ Continuity Pass marketing claim.
 */

import { encryptPrivateKeyHex } from "@dweb/crypto/encrypt-private-key-hex";
import { derivePublicKeyHex } from "@dweb/crypto/derive-public-key-hex";
import { generatePrivateKeyHex } from "@dweb/crypto/generate-private-key-hex";
import type { ViteIdentityRecord } from "../auth/vite-passphrase-device-unlock";
import type { ContinuityM1PeerTrust } from "./continuity-m1-snapshot";
import { createViteContinuityPorts } from "./vite-continuity-ports";

export type ContinuityDualDeviceL2LocalMatrix = {
  deviceAExportFile: boolean;
  deviceBImportFile: boolean;
  deviceACreateTransfer: boolean;
  deviceCAcceptTransfer: boolean;
  pubkeyRestoredOnB: boolean;
  pubkeyRestoredOnC: boolean;
  peerTrustRestoredOnB: boolean;
  peerTrustRestoredOnC: boolean;
};

export type ContinuityDualDeviceL2LocalResult = Readonly<{
  ok: boolean;
  dualDeviceL2Pass: boolean;
  continuityPassClaimable: boolean;
  matrix: ContinuityDualDeviceL2LocalMatrix;
  publicKeyHex: string;
  reason?: string;
}>;

type MemStore = {
  identity: ViteIdentityRecord | null;
  peerTrust: ContinuityM1PeerTrust;
};

const emptyPeerTrust = (): ContinuityM1PeerTrust => ({
  acceptedPeers: [],
  mutedPeers: [],
});

const makePorts = (profileId: string, store: MemStore) => (
  createViteContinuityPorts({
    profileId,
    downloadOnExport: false,
    readIdentityRecord: () => store.identity,
    readPeerTrust: () => store.peerTrust,
    writeIdentityRecord: (_id, record) => {
      store.identity = record;
    },
    writePeerTrust: (_pk, peerTrust) => {
      store.peerTrust = peerTrust;
    },
    readHomeSession: () => null,
  })
);

/**
 * Prove Continuity restore across two wiped “devices” via file + M4 transfer.
 * Honesty: dualDeviceL2Pass may become true; Continuity Pass marketing stays false.
 */
export const runContinuityDualDeviceL2Local = async (params?: Readonly<{
  devicePassphrase?: string;
  continuityPassphrase?: string;
  acceptedPeer?: string;
}>): Promise<ContinuityDualDeviceL2LocalResult> => {
  const devicePassphrase = params?.devicePassphrase ?? "r6c-device-pass";
  const continuityPassphrase = params?.continuityPassphrase ?? "r6c-continuity-pass";
  const acceptedPeer = params?.acceptedPeer ?? "peer-trusted-1";

  const privateKeyHex = generatePrivateKeyHex();
  const publicKeyHex = derivePublicKeyHex(privateKeyHex);
  const encryptedPrivateKey = await encryptPrivateKeyHex({
    privateKeyHex,
    passphrase: devicePassphrase,
  });

  const storeA: MemStore = {
    identity: {
      encryptedPrivateKey,
      publicKeyHex,
      username: "r6c-alice",
    },
    peerTrust: {
      acceptedPeers: [acceptedPeer],
      mutedPeers: [],
    },
  };
  const portsA = makePorts("r6c-device-a", storeA);

  const matrix: ContinuityDualDeviceL2LocalMatrix = {
    deviceAExportFile: false,
    deviceBImportFile: false,
    deviceACreateTransfer: false,
    deviceCAcceptTransfer: false,
    pubkeyRestoredOnB: false,
    pubkeyRestoredOnC: false,
    peerTrustRestoredOnB: false,
    peerTrustRestoredOnC: false,
  };

  const exported = await portsA.exportSealedSnapshot({
    continuityPassphrase,
    devicePassphrase,
  });
  matrix.deviceAExportFile = exported.ok === true && Boolean(exported.serialized);
  if (!matrix.deviceAExportFile || !exported.serialized) {
    return {
      ok: false,
      dualDeviceL2Pass: false,
      continuityPassClaimable: false,
      matrix,
      publicKeyHex,
      reason: exported.error ?? "Device A file export failed",
    };
  }

  const storeB: MemStore = { identity: null, peerTrust: emptyPeerTrust() };
  const portsB = makePorts("r6c-device-b", storeB);
  const imported = await portsB.importSealedSnapshot(exported.serialized, {
    continuityPassphrase,
  });
  matrix.deviceBImportFile = imported.ok === true;
  matrix.pubkeyRestoredOnB = storeB.identity?.publicKeyHex === publicKeyHex;
  matrix.peerTrustRestoredOnB = storeB.peerTrust.acceptedPeers.includes(acceptedPeer);

  const offered = await portsA.createDeviceTransferOffer({
    continuityPassphrase,
    devicePassphrase,
  });
  matrix.deviceACreateTransfer = (
    offered.ok === true
    && Boolean(offered.transferOfferJson)
    && Boolean(offered.transferCode)
  );
  if (!matrix.deviceACreateTransfer) {
    return {
      ok: false,
      dualDeviceL2Pass: false,
      continuityPassClaimable: false,
      matrix,
      publicKeyHex,
      reason: offered.error ?? "Device A M4 transfer offer failed",
    };
  }

  const storeC: MemStore = { identity: null, peerTrust: emptyPeerTrust() };
  const portsC = makePorts("r6c-device-c", storeC);
  const accepted = await portsC.acceptDeviceTransferOffer({
    continuityPassphrase,
    transferOfferJson: offered.transferOfferJson!,
    transferCode: offered.transferCode!,
  });
  matrix.deviceCAcceptTransfer = accepted.ok === true;
  matrix.pubkeyRestoredOnC = storeC.identity?.publicKeyHex === publicKeyHex;
  matrix.peerTrustRestoredOnC = storeC.peerTrust.acceptedPeers.includes(acceptedPeer);

  const ok = (
    matrix.deviceAExportFile
    && matrix.deviceBImportFile
    && matrix.pubkeyRestoredOnB
    && matrix.peerTrustRestoredOnB
    && matrix.deviceACreateTransfer
    && matrix.deviceCAcceptTransfer
    && matrix.pubkeyRestoredOnC
    && matrix.peerTrustRestoredOnC
  );

  const namedAsk = (
    (globalThis as { process?: { env?: Record<string, string | undefined> } })
      .process?.env?.OBSCUR_CONTINUITY_PASS_NAMED_ASK === "1"
  );
  const continuityPassClaimable = ok && namedAsk;

  return {
    ok,
    dualDeviceL2Pass: ok,
    /** Marketing Continuity Pass requires dual-device L2 Pass + named ask env. */
    continuityPassClaimable,
    matrix,
    publicKeyHex,
    reason: ok
      ? (
        continuityPassClaimable
          ? "Local dual-profile Continuity L2 Pass (file + M4) · Continuity Pass Pass (named ask)"
          : "Local dual-profile Continuity L2 Pass (file + M4) · Continuity Pass not claimed"
      )
      : "Local dual-profile Continuity L2 incomplete",
  };
};
