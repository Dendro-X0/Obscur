import {
  acceptContinuityPairingOffer,
  createContinuityPairingOffer,
  type ContinuityPairingSession,
} from "./continuity-pairing";
import {
  createContinuityDeviceDeltaOffer,
  parseContinuityDeviceDeltaOffer,
  serializeContinuityDeviceDeltaOffer,
  type ContinuityDeviceDeltaRecord,
} from "./continuity-device-delta";
import {
  inventorySealedSnapshotFields,
  type SealedSnapshotInventory,
} from "./sealed-snapshot-inventory";
import type { ContinuityPorts } from "./ports";
import type { ContinuityRestoreHonesty } from "./continuity-tiers";

/**
 * Cut 7.4 / 8–15 + R6b + F2a Cut16 lab Continuity ports — honesty + inventory + pairing + deltas.
 * Real M1/M2/M4/M5/M6 seal: native vite adapter when prefer-native.
 * ≠ Continuity Pass · pairing ≠ live sync · Cut16 ≠ live delta sync Pass.
 */

const LAB_FIELD_SET = Object.freeze([
  "publicKeyHex",
  "profile",
  "peerTrust",
  "privacySettings",
  "relayList",
  "uiSettings",
] as const);

export const createLabContinuityPorts = (params?: Readonly<{
  presentFields?: ReadonlyArray<string>;
  honestyOverride?: ContinuityRestoreHonesty;
  labPublicKeyHexHint?: string;
}>): ContinuityPorts => {
  const presentFields = params?.presentFields ?? [...LAB_FIELD_SET];
  let activePairing: ContinuityPairingSession | null = null;
  /** F2a — in-memory device delta residue · ≠ live delta sync Pass. */
  const deviceDeltas: ContinuityDeviceDeltaRecord[] = [];

  const inventory = (): SealedSnapshotInventory => {
    const base = inventorySealedSnapshotFields(presentFields);
    if (params?.honestyOverride) {
      return { ...base, honesty: params.honestyOverride };
    }
    return base;
  };

  const refuse = async () => {
    const snap = inventory();
    return {
      ok: false as const,
      honesty: snap.honesty,
      inventory: snap,
      reasonCode: "lab_stub" as const,
      error: "Lab Continuity door — native M1/M2/M4 adapter off (OBSCUR_DESKTOP_UI_LAB_STUBS or no host) · ≠ Continuity Pass",
    };
  };

  return {
    getHonesty: () => inventory().honesty,
    getInventory: () => inventory(),
    exportSealedSnapshot: async () => refuse(),
    importSealedSnapshot: async () => refuse(),
    publishSealedSnapshotToHome: async () => refuse(),
    restoreSealedSnapshotFromHome: async () => refuse(),
    createDeviceTransferOffer: async () => refuse(),
    acceptDeviceTransferOffer: async () => refuse(),
    listLinkedDevices: () => [],
    enrollThisDevice: () => {
      throw new Error("Lab Continuity door — linked-device enroll off · ≠ Continuity Pass");
    },
    revokeLinkedDevice: () => null,
    backfillFromPrivateHome: async () => ({
      ok: false,
      reasonCode: "home_unavailable",
      error: "Lab Continuity door — M6 home backfill off · ≠ Continuity Pass",
    }),
    getLastHomeBackfillReport: () => null,
    createPeerHistoryGrant: () => ({
      ok: false,
      reasonCode: "lab_stub",
      error: "Lab Continuity door — peer history grants off · ≠ Continuity Pass",
    }),
    acceptPeerHistoryGrant: () => ({
      ok: false,
      reasonCode: "lab_stub",
      error: "Lab Continuity door — peer history grants off · ≠ Continuity Pass",
    }),
    listPeerHistoryGrants: () => [],
    createPairingSession: (request) => {
      const created = createContinuityPairingOffer({
        publicKeyHexHint: (
          request?.publicKeyHexHint
          ?? params?.labPublicKeyHexHint
          ?? "11".repeat(32)
        ),
        inventoryHashes: request?.inventoryHashes ?? presentFields.map((field) => `lab:${field}`),
      });
      if (created.ok && created.session) {
        activePairing = created.session;
      }
      return created;
    },
    acceptPairingSession: (request) => {
      const accepted = acceptContinuityPairingOffer({
        offerJson: request.offerJson,
        transferCode: request.transferCode,
        localPublicKeyHexHint: (
          request.localPublicKeyHexHint
          ?? params?.labPublicKeyHexHint
          ?? "22".repeat(32)
        ),
      });
      if (accepted.ok && accepted.session) {
        activePairing = accepted.session;
      }
      return accepted;
    },
    getActivePairingSession: () => activePairing,
    endPairingSession: () => {
      activePairing = activePairing
        ? { ...activePairing, phase: "ended" }
        : null;
      activePairing = null;
    },
    createDeviceDeltaOffer: (request) => {
      try {
        const offer = createContinuityDeviceDeltaOffer({
          targetDeviceId: request.targetDeviceId,
          inventoryHashes: request.inventoryHashes ?? presentFields.map((field) => `lab:${field}`),
          sourceDeviceIdHint: "lab-device",
        });
        deviceDeltas.unshift({
          deltaId: offer.deltaId,
          direction: "outgoing",
          targetDeviceId: offer.targetDeviceId,
          sourceDeviceIdHint: offer.sourceDeviceIdHint,
          opaqueInventoryJson: offer.opaqueInventoryJson,
          honestyNote: "opaque_device_delta",
          liveDeltaSyncClaimable: false,
          createdAtUnixMs: offer.createdAtUnixMs,
          status: "offered",
        });
        return {
          ok: true,
          deltaOfferJson: serializeContinuityDeviceDeltaOffer(offer),
          transferCode: offer.transferCode,
          offer,
          liveDeltaSyncClaimable: false,
        };
      } catch (error) {
        return {
          ok: false,
          reasonCode: "missing_target",
          error: error instanceof Error ? error.message : "Device delta create failed",
          liveDeltaSyncClaimable: false,
        };
      }
    },
    acceptDeviceDeltaOffer: (request) => {
      const offer = parseContinuityDeviceDeltaOffer(request.offerJson);
      if (!offer) {
        return {
          ok: false,
          reasonCode: "invalid_offer",
          error: "Invalid device delta offer",
          liveDeltaSyncClaimable: false,
        };
      }
      const now = Date.now();
      if (now > offer.expiresAtUnixMs) {
        return {
          ok: false,
          reasonCode: "expired",
          error: "Device delta offer expired",
          liveDeltaSyncClaimable: false,
        };
      }
      if (request.transferCode.trim().replace(/\s+/g, "") !== offer.transferCode) {
        return {
          ok: false,
          reasonCode: "wrong_code",
          error: "Wrong device delta transfer code",
          liveDeltaSyncClaimable: false,
        };
      }
      const record: ContinuityDeviceDeltaRecord = {
        deltaId: offer.deltaId,
        direction: "incoming",
        targetDeviceId: offer.targetDeviceId,
        sourceDeviceIdHint: offer.sourceDeviceIdHint,
        opaqueInventoryJson: offer.opaqueInventoryJson,
        honestyNote: "opaque_device_delta",
        liveDeltaSyncClaimable: false,
        createdAtUnixMs: offer.createdAtUnixMs,
        acceptedAtUnixMs: now,
        status: "accepted",
      };
      deviceDeltas.unshift(record);
      return { ok: true, record, liveDeltaSyncClaimable: false };
    },
    listDeviceDeltaRecords: () => [...deviceDeltas],
    getLiveDeltaSyncClaimable: () => false,
  };
};
