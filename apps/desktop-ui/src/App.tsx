import { lazy, Suspense, useState } from "react";
import { AuthDoor } from "./auth/AuthDoor";
import { createLabDeviceUnlockPort, LAB_AUTH_DOOR_DEFAULTS } from "./auth/lab-device-unlock-port";
import { resolveDesktopUiDeviceUnlockPort } from "./auth/resolve-device-unlock-port";
import { createVitePassphraseDeviceUnlockHandlers, readViteIdentityRecord } from "./auth/vite-passphrase-device-unlock";
import { createViteNativeDeviceUnlockPort } from "./auth/vite-native-device-unlock";
import { resolveAccountSpineContinuityPorts } from "./account-spine-continuity-as3";
import { createLabAccountSpineSyncPorts } from "./account-sync/lab-account-spine-sync-ports";
import { resolveAccountSpineSyncPorts } from "./account-sync/resolve-account-spine-sync-ports";
import { createViteAccountSpineSyncPorts } from "./account-sync/vite-account-spine-sync-ports";
import { createLabContinuityPorts } from "./continuity/lab-continuity-ports";
import { createViteContinuityPorts } from "./continuity/vite-continuity-ports";
import {
  attachTrustedPeerDmCarrier,
} from "./private-trust/attach-trusted-peer-dm-carrier";
import { attachCrossWindowCasBlob } from "./private-trust/attach-cross-window-cas-blob";
import { createBroadcastChannelCasBlobCarrier } from "./private-trust/broadcast-channel-cas-blob-carrier";
import { createBroadcastChannelDmCarrier } from "./private-trust/broadcast-channel-dm-carrier";
import { composeCasBlobCarriers } from "./private-trust/compose-cas-blob-carriers";
import { composeDmCarriers } from "./private-trust/compose-dm-carrier";
import { createDmCarrierDeliverHomeEnvelope } from "./private-trust/dm-carrier-trust-crm";
import { createLabPrivateTrustHomePorts } from "./private-trust/lab-private-trust-ports";
import { createNativePrivateTrustHomePorts } from "./private-trust/native-private-trust-ports";
import type { PrivateTrustHomePorts } from "./private-trust/ports";
import { resolveDesktopUiPrivateTrustHomePorts } from "./private-trust/resolve-private-trust-ports";
import { createRemasterNostrWire } from "./private-trust/remaster-nostr-wire";
import { sendRemasterNostrDm } from "./private-trust/send-remaster-nostr-dm";
import { createTauriEventCasBlobCarrier } from "./private-trust/tauri-event-cas-blob-carrier";
import { createTauriEventDmCarrier } from "./private-trust/tauri-event-dm-carrier";
import {
  isTrustedContactForDial,
  normalizePeerPubkey,
  type TrustEdgeState,
} from "./trust/ports";
import { RemasterI18nProvider } from "./i18n";
import { RemasterStageLoading } from "./shell/RemasterStageLoading";
import { RemasterToastHost } from "./shell/RemasterToastHost";
import { HUMAN_FIRST_HFR24_STAMP } from "./human-first-remaster-hfr24";

/** LH1 — post-auth shell code-split · auth cold-load must not pay for all product doors. */
const PrivateTrustHome = lazy(async () => {
  const mod = await import("./private-trust/PrivateTrustHome");
  return { default: mod.PrivateTrustHome };
});
import { createViteHomeEnvelopeDeliver } from "./private-trust/vite-private-dc-session";
import {
  detectDesktopUiNativeRuntime,
  readDesktopUiLabStubsForced,
} from "./runtime/desktop-ui-adapter-selection";
import { createViteTauriEngineHost } from "./runtime/vite-tauri-engine-host";
import type { RemasterTitleBarChrome } from "./shell/title-bar-chrome";
import { resolveDesktopUiBootProfileId } from "./shell/desktop-window-boot";
import { evaluateRemasterDemoFace } from "./shell/remaster-demo-face";
import { TitleBar } from "./shell/TitleBar";
import {
  attachGroupInviteConsent,
  attachGroupLifecycleNotify,
  attachGroupThreadFanout,
  createNativeJoinedGroupsPorts,
  createRemasterMultipartyWire,
  resolveDesktopUiJoinedGroupsPorts,
} from "./groups";
import {
  createNativeQuarantinePorts,
  resolveDesktopUiQuarantinePorts,
} from "./quarantine";
import { createRemasterFileTransferWire } from "./private-trust/remaster-file-transfer-wire";
import { createLabConfiguredRelayUrlsPorts } from "./settings/lab-configured-relay-urls-ports";
import { createLabDmTombstonesPorts } from "./settings/lab-dm-tombstones-ports";
import { createLabDrSessionMetaPorts } from "./settings/lab-dr-session-meta-ports";
import { createLabOutboxDuePorts } from "./settings/lab-outbox-due-ports";
import { createLabProfileWipePorts } from "./settings/lab-profile-wipe-ports";
import { createLabRelayCheckpointsPorts } from "./settings/lab-relay-checkpoints-ports";
import { createNativeConfiguredRelayUrlsPorts } from "./settings/native-configured-relay-urls-ports";
import { createNativeDmTombstonesPorts } from "./settings/native-dm-tombstones-ports";
import { createNativeDrSessionMetaPorts } from "./settings/native-dr-session-meta-ports";
import { createNativeOutboxDuePorts } from "./settings/native-outbox-due-ports";
import { createNativeProfileWipePorts } from "./settings/native-profile-wipe-ports";
import { createNativeRelayCheckpointsPorts } from "./settings/native-relay-checkpoints-ports";
import { resolveDesktopUiConfiguredRelayUrlsPorts } from "./settings/resolve-configured-relay-urls-ports";
import { resolveDesktopUiDmTombstonesPorts } from "./settings/resolve-dm-tombstones-ports";
import { resolveDesktopUiDrSessionMetaPorts } from "./settings/resolve-dr-session-meta-ports";
import { resolveDesktopUiOutboxDuePorts } from "./settings/resolve-outbox-due-ports";
import { resolveAccountSpineWipePorts } from "./dcs4-account-spine-wipe";
import { resolveDesktopUiRelayCheckpointsPorts } from "./settings/resolve-relay-checkpoints-ports";
import {
  createLabMessageSearchPorts,
  createNativeMessageSearchPorts,
  resolveDesktopUiMessageSearchPorts,
} from "./search";
import {
  createLabVaultMediaIndexPorts,
  createNativeVaultMediaIndexPorts,
  resolveDesktopUiVaultMediaIndexPorts,
} from "./storage";
import {
  attachTrustedPeerSignalsCarrier,
  createLabPeerSignalsWirePorts,
  createLabProductSignalsPorts,
  createNativeProductSignalsPorts,
  resolveDesktopUiProductSignalsPorts,
} from "./product-signals";
import {
  attachTrustedPeerReactionCarrier,
  createLabReactionSyncPorts,
} from "./reaction-sync";
import { createLabTrustPorts } from "./trust/lab-trust-ports";
import {
  composeVoiceSignalingPorts,
  createBroadcastChannelVoiceSignalingPort,
  createDeliverVoiceSignalingPort,
  createHostT3VoiceDeliver,
  createLabCallRecordsPorts,
  createLabVoicePorts,
  createNativeCallRecordsPorts,
  createTauriEventVoiceSignalingPort,
  createWebrtcVoicePorts,
  readDesktopUiWebrtcVoiceOptIn,
  REMASTER_OUTGOING_RING_TIMEOUT_MS,
  resolveDesktopUiCallRecordsPorts,
  resolveDesktopUiVoicePorts,
} from "./voice";
import { resolveAccountSpineCrmPorts } from "./account-spine-crm-as2";
import { createNativeTrustPorts } from "./trust/native-trust-ports";

/**
 * Cut 4.4 / 8–11 / PT1–PT2 — prefer-native App + Continuity + Trust CRM + product-depth Auth/Home.
 * Lab stubs only when OBSCUR_DESKTOP_UI_LAB_STUBS=1 or host absent.
 * Soft L3 / Continuity Pass not claimed · DM ≠ contact.
 */

const forceLabStubs = readDesktopUiLabStubsForced();
const isNativeRuntime = detectDesktopUiNativeRuntime();
const profileId = resolveDesktopUiBootProfileId(LAB_AUTH_DOOR_DEFAULTS.profileId);
const identity = readViteIdentityRecord(profileId);
/** Empty device → AuthDoor create path (Cut 11); do not invent LAB pubkey as product identity. */
const expectedPublicKeyHex = (identity?.publicKeyHex
  ?? (forceLabStubs || !isNativeRuntime
    ? LAB_AUTH_DOOR_DEFAULTS.expectedPublicKeyHex
    : "")) as typeof LAB_AUTH_DOOR_DEFAULTS.expectedPublicKeyHex;

const labDeviceUnlock = createLabDeviceUnlockPort({
  acceptedPassphrase: LAB_AUTH_DOOR_DEFAULTS.acceptedPassphrase,
  publicKeyHex: expectedPublicKeyHex,
});

const nativeDeviceUnlock = createViteNativeDeviceUnlockPort(
  createVitePassphraseDeviceUnlockHandlers(),
);

const resolvedDeviceUnlock = resolveDesktopUiDeviceUnlockPort({
  isNativeRuntime,
  forceLabStubs,
  labPort: labDeviceUnlock,
  nativePort: nativeDeviceUnlock,
});

/**
 * Named cut 2026-12-23 — prefer native Trust CRM / PrivateTrust when Tauri is present.
 * Cut 3 SQLite fence retired for CRM resolve · lab only when LAB_STUBS or non-native.
 * Soft L3 invent false · Pass invent false · gaClaimable false · unlock+CRM proof owed on tip.
 */
const remasterTrustCrmUsesLab = false;
const remasterPreferPrivateDc = false;
const remasterNostrWire = createRemasterNostrWire();
const resolveRemasterNostrSenderPubkey = (): string | null => {
  const live = readViteIdentityRecord(profileId)?.publicKeyHex?.trim() ?? "";
  const hex = (live || expectedPublicKeyHex || "").trim().toLowerCase();
  return hex || null;
};

const labPrivateTrustPortsBase = createLabPrivateTrustHomePorts({
  preferPrivateDc: remasterPreferPrivateDc,
  profileId,
  resolveNostrSenderPubkey: resolveRemasterNostrSenderPubkey,
  nostrWire: remasterNostrWire,
});

/** K5e — shared native host; H-dc deliver prefers kernel private_dc carrier when present. */
const nativeEngineHost = isNativeRuntime ? createViteTauriEngineHost() : null;
const nativeHomeDeliver = createViteHomeEnvelopeDeliver({
  profileId,
  host: nativeEngineHost,
});

/**
 * Trusted-peer DM carrier: BroadcastChannel (same partition) + Tauri global event
 * (cross-profile windows — BC dies across WebView data_directory partitions).
 * Also carries leave demote + trust invite CRM · Soft L3 / Pass invent false.
 * Declared before native PrivateTrust ports so att-v1 can fall back without H-dc session.
 */
const remasterDmCarrier = composeDmCarriers([
  createBroadcastChannelDmCarrier({ profileId }),
  // forceEnable: do not drop Tauri bus when module boot races shell detect —
  // BC alone falsely "accepts" while peer WebView never hears (cross-partition).
  createTauriEventDmCarrier({ forceEnable: true }),
]);
const resolveRemasterSelfPeerId = (): string => {
  const live = readViteIdentityRecord(profileId)?.publicKeyHex?.trim() ?? "";
  return normalizePeerPubkey(live || expectedPublicKeyHex || "");
};
/** Lab remaster: invite + leave lifecycle notify over DM carrier (≠ Soft L3 Fixed). */
const remasterLabTrustDeliver = remasterDmCarrier
  ? createDmCarrierDeliverHomeEnvelope({
    carrier: remasterDmCarrier,
    resolveFromPubkey: resolveRemasterSelfPeerId,
  })
  : undefined;

const nativePrivateTrustPortsBase = nativeEngineHost
  ? createNativePrivateTrustHomePorts({
    host: nativeEngineHost,
    profileId,
    preferPrivateDc: remasterPreferPrivateDc,
    // Prefer remaster DM carrier (Tauri event + BC) like Trust CRM —
    // nativeHomeDeliver alone is H-dc HTTP and fail-closes without session,
    // so dual-window att-v1 never reaches B on vite-lab day-to-day.
    deliverHomeEnvelope: remasterLabTrustDeliver ?? nativeHomeDeliver,
    resolveNostrSenderPubkey: resolveRemasterNostrSenderPubkey,
    nostrWire: remasterNostrWire,
  })
  : labPrivateTrustPortsBase;

/** AS3 / Cut 8.4 — Continuity Plane A account I/O · Pass invent false. */
const labContinuityPorts = createLabContinuityPorts();
const viteContinuityPorts = createViteContinuityPorts({ profileId });
const resolvedContinuity = resolveAccountSpineContinuityPorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labContinuityPorts,
  nativePorts: viteContinuityPorts,
});

/** AS4b — Plane A account-state sync · claimable false · relays ≠ chat. */
const labAccountSyncPorts = createLabAccountSpineSyncPorts();
const viteAccountSyncPorts = createViteAccountSpineSyncPorts({
  profileId,
  continuityPorts: viteContinuityPorts,
});
const resolvedAccountSync = resolveAccountSpineSyncPorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labAccountSyncPorts,
  nativePorts: viteAccountSyncPorts,
});

/** PT1 / PT3 — Trust CRM + H-dc invite prefer-native vs lab memory. */
const labTrustPorts = createLabTrustPorts({
  selfPubkey: expectedPublicKeyHex || undefined,
  resolveSelfPubkey: resolveRemasterSelfPeerId,
  /** Hub CX — vite CRM residue across reload (≠ Soft L3 invent). */
  profileId,
  deliverHomeEnvelope: remasterLabTrustDeliver,
});
const nativeTrustPorts = nativeEngineHost
  ? createNativeTrustPorts({
    host: nativeEngineHost,
    profileId,
    selfPubkey: expectedPublicKeyHex || undefined,
    resolveSelfPubkey: resolveRemasterSelfPeerId,
    // Prefer remaster DM carrier (Tauri event + BC) so dual-window Requests ingest works.
    // nativeHomeDeliver alone is H-dc HTTP — fails closed without session · peer never sees invite.
    deliverHomeEnvelope: remasterLabTrustDeliver ?? nativeHomeDeliver,
  })
  : labTrustPorts;
	/** AS2 — Plane A CRM sole owner · Soft L3 invent false. */
	const resolvedTrust = resolveAccountSpineCrmPorts({
	  isNativeRuntime,
	  forceLabStubs: forceLabStubs || remasterTrustCrmUsesLab,
	  labPorts: labTrustPorts,
	  nativePorts: nativeTrustPorts,
	});

const resolveRemasterPeerTrustState = async (
  peerId: string,
): Promise<TrustEdgeState | null> => {
  const peer = normalizePeerPubkey(peerId);
  if (!peer) {
    return null;
  }
  try {
    const edges = await resolvedTrust.ports.listEdges();
    return edges.find((row) => normalizePeerPubkey(row.peerPubkey) === peer)?.state ?? null;
  } catch {
    return null;
  }
};
const labPrivateTrustPorts = attachTrustedPeerDmCarrier({
  ports: labPrivateTrustPortsBase,
  carrier: remasterDmCarrier,
  selfPeerId: expectedPublicKeyHex || "",
  resolveSelfPeerId: resolveRemasterSelfPeerId,
  resolvePeerTrustState: resolveRemasterPeerTrustState,
});
const nativePrivateTrustPorts = attachTrustedPeerDmCarrier({
  ports: nativePrivateTrustPortsBase,
  carrier: remasterDmCarrier,
  selfPeerId: expectedPublicKeyHex || "",
  resolveSelfPeerId: resolveRemasterSelfPeerId,
  resolvePeerTrustState: resolveRemasterPeerTrustState,
});
const resolvedPrivateTrust = resolveDesktopUiPrivateTrustHomePorts({
  isNativeRuntime,
  forceLabStubs: forceLabStubs || remasterTrustCrmUsesLab,
  labPorts: labPrivateTrustPorts,
  nativePorts: nativePrivateTrustPorts,
});

/** G4-core — lab remaster file-transfer wire (memory CAS · DHT unsupported) · native AppData. */
const remasterFileTransferWire = createRemasterFileTransferWire({
  remasterProfileId: profileId,
});
const labQuarantinePorts = remasterFileTransferWire.remasterQuarantine;
const nativeQuarantinePorts = createNativeQuarantinePorts({ profileId });
const resolvedQuarantine = resolveDesktopUiQuarantinePorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labQuarantinePorts,
  nativePorts: nativeQuarantinePorts,
});

/**
 * Cross-profile CAS blob carrier — BC + Tauri event (same partition vs partitioned WebViews).
 * Eager push after attach send · Fetch/request for miss · ≠ DHT / Continuity Pass invent.
 */
const remasterCasBlobCarrier = composeCasBlobCarriers([
  createBroadcastChannelCasBlobCarrier(),
  createTauriEventCasBlobCarrier(),
]);
const remasterCasBlobSession = attachCrossWindowCasBlob({
  carrier: remasterCasBlobCarrier,
  quarantine: resolvedQuarantine.ports,
  selfPeerId: expectedPublicKeyHex || profileId,
  resolveSelfPeerId: resolveRemasterSelfPeerId,
});
const remasterCasBlobTransport = remasterCasBlobSession?.transport
  ?? remasterFileTransferWire.remasterFetchTransport;

const withEagerCasBlobPush = (
  ports: PrivateTrustHomePorts,
): PrivateTrustHomePorts => {
  const session = remasterCasBlobSession;
  const baseSend = ports.sendQuarantineAttachment;
  if (!session || !baseSend) {
    return ports;
  }
  return {
    ...ports,
    sendQuarantineAttachment: async (params) => {
      const result = await baseSend(params);
      if (!result.ok || params.carrier !== "private_dc") {
        return result;
      }
      try {
        const bytes = await resolvedQuarantine.ports.readBytesById(
          params.attachment.quarantineItemId,
        );
        if (bytes && bytes.byteLength > 0) {
          session.pushBlob({
            contentHash: params.attachment.quarantineItemId,
            fileName: params.attachment.fileName,
            mimeType: params.attachment.mimeType,
            bytes,
          });
        }
      } catch {
        // best-effort · pointer already published
      }
      return result;
    },
  };
};
const remasterPrivateTrustPorts = withEagerCasBlobPush(resolvedPrivateTrust.ports);

/** R5m — lab remaster multiparty wire (shared store) · native workspace.listGroups. */
const remasterMultipartyWire = createRemasterMultipartyWire({
  /** Hub CX — vite rooms residue across reload (≠ multiparty sync Pass). */
  profileId,
});
const labJoinedGroupsPortsBase = remasterMultipartyWire.remasterPorts;
const nativeJoinedGroupsPortsBase = nativeEngineHost
  ? createNativeJoinedGroupsPorts({
    host: nativeEngineHost,
    profileId,
  })
  : labJoinedGroupsPortsBase;
/** Leave/remove member → E2E lifecycle notify over remaster DM carrier. */
const labJoinedGroupsLifecycle = attachGroupLifecycleNotify({
  ports: labJoinedGroupsPortsBase,
  selfPubkey: expectedPublicKeyHex || "",
  resolveSelfPubkey: resolveRemasterSelfPeerId,
  carrier: remasterDmCarrier,
  deliverHomeEnvelope: remasterLabTrustDeliver,
});
const nativeJoinedGroupsLifecycle = attachGroupLifecycleNotify({
  ports: nativeJoinedGroupsPortsBase,
  selfPubkey: expectedPublicKeyHex || "",
  resolveSelfPubkey: resolveRemasterSelfPeerId,
  carrier: remasterDmCarrier,
  deliverHomeEnvelope: nativeHomeDeliver ?? remasterLabTrustDeliver,
});
/** Group invite → peer Accept over same DM carrier (≠ auto-join · ≠ multiparty invent). */
const labJoinedGroupsInvite = attachGroupInviteConsent({
  ports: labJoinedGroupsLifecycle,
  selfPubkey: expectedPublicKeyHex || "",
  resolveSelfPubkey: resolveRemasterSelfPeerId,
  carrier: remasterDmCarrier,
  deliverHomeEnvelope: remasterLabTrustDeliver,
});
const nativeJoinedGroupsInvite = attachGroupInviteConsent({
  ports: nativeJoinedGroupsLifecycle,
  selfPubkey: expectedPublicKeyHex || "",
  resolveSelfPubkey: resolveRemasterSelfPeerId,
  carrier: remasterDmCarrier,
  deliverHomeEnvelope: nativeHomeDeliver ?? remasterLabTrustDeliver,
});
/** P1.2 — trusted CRM hex peers when local group roster is thin · ≠ invent contacts. */
const resolveGroupThreadExtraFanoutPeers = async (): Promise<ReadonlyArray<string>> => {
  try {
    const edges = await resolvedTrust.ports.listEdges();
    return edges
      .filter((row) => isTrustedContactForDial(row.state))
      .map((row) => normalizePeerPubkey(row.peerPubkey))
      .filter(Boolean);
  } catch {
    return [];
  }
};
/** P1.2 M2 — room chatter fanout over trusted DM carrier · claimable false. */
const labJoinedGroupsPorts = attachGroupThreadFanout({
  ports: labJoinedGroupsInvite,
  selfPubkey: expectedPublicKeyHex || "",
  resolveSelfPubkey: resolveRemasterSelfPeerId,
  resolveExtraFanoutPeers: resolveGroupThreadExtraFanoutPeers,
  carrier: remasterDmCarrier,
  deliverHomeEnvelope: remasterLabTrustDeliver,
});
const nativeJoinedGroupsPorts = attachGroupThreadFanout({
  ports: nativeJoinedGroupsInvite,
  selfPubkey: expectedPublicKeyHex || "",
  resolveSelfPubkey: resolveRemasterSelfPeerId,
  resolveExtraFanoutPeers: resolveGroupThreadExtraFanoutPeers,
  carrier: remasterDmCarrier,
  deliverHomeEnvelope: nativeHomeDeliver ?? remasterLabTrustDeliver,
});
const resolvedJoinedGroups = resolveDesktopUiJoinedGroupsPorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labJoinedGroupsPorts,
  nativePorts: nativeJoinedGroupsPorts,
});

/** R21 — kernel configured relays read-only: lab empty · native transport.listConfiguredRelayUrls. */
const labConfiguredRelayUrlsPorts = createLabConfiguredRelayUrlsPorts();
const nativeConfiguredRelayUrlsPorts = nativeEngineHost
  ? createNativeConfiguredRelayUrlsPorts({
    host: nativeEngineHost,
    profileId,
  })
  : labConfiguredRelayUrlsPorts;
const resolvedConfiguredRelayUrls = resolveDesktopUiConfiguredRelayUrlsPorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labConfiguredRelayUrlsPorts,
  nativePorts: nativeConfiguredRelayUrlsPorts,
});

/** R22 — kernel relay checkpoints read-only: lab empty · native transport.listRelayCheckpoints. */
const labRelayCheckpointsPorts = createLabRelayCheckpointsPorts();
const nativeRelayCheckpointsPorts = nativeEngineHost
  ? createNativeRelayCheckpointsPorts({
    host: nativeEngineHost,
    profileId,
  })
  : labRelayCheckpointsPorts;
const resolvedRelayCheckpoints = resolveDesktopUiRelayCheckpointsPorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labRelayCheckpointsPorts,
  nativePorts: nativeRelayCheckpointsPorts,
});

/** R23 — vault media index read-only: lab empty · native persistence.listVaultMediaIndex. */
const labVaultMediaIndexPorts = createLabVaultMediaIndexPorts();
const nativeVaultMediaIndexPorts = nativeEngineHost
  ? createNativeVaultMediaIndexPorts({
    host: nativeEngineHost,
    profileId,
  })
  : labVaultMediaIndexPorts;
const resolvedVaultMediaIndex = resolveDesktopUiVaultMediaIndexPorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labVaultMediaIndexPorts,
  nativePorts: nativeVaultMediaIndexPorts,
});

/** R24 — call records read-only: lab empty · native persistence.listCallRecords. */
const labCallRecordsPorts = createLabCallRecordsPorts();
const nativeCallRecordsPorts = nativeEngineHost
  ? createNativeCallRecordsPorts({
    host: nativeEngineHost,
    profileId,
  })
  : labCallRecordsPorts;
const resolvedCallRecords = resolveDesktopUiCallRecordsPorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labCallRecordsPorts,
  nativePorts: nativeCallRecordsPorts,
});

/** R25 — message search read-only: lab empty · native persistence.searchMessages. */
const labMessageSearchPorts = createLabMessageSearchPorts();
const nativeMessageSearchPorts = nativeEngineHost
  ? createNativeMessageSearchPorts({
    host: nativeEngineHost,
    profileId,
  })
  : labMessageSearchPorts;
const resolvedMessageSearch = resolveDesktopUiMessageSearchPorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labMessageSearchPorts,
  nativePorts: nativeMessageSearchPorts,
});

/** DCS4 / R26 — Plane A wipe sole owner: lab no-op · native persistence.wipeProfileLocalData. */
const labProfileWipePorts = createLabProfileWipePorts(profileId);
const nativeProfileWipePorts = nativeEngineHost
  ? createNativeProfileWipePorts({
    host: nativeEngineHost,
    profileId,
  })
  : labProfileWipePorts;
const resolvedProfileWipe = resolveAccountSpineWipePorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labProfileWipePorts,
  nativePorts: nativeProfileWipePorts,
});

/** B5w — product signals: lab memory · native dm product_signals · ≠ sync Pass. */
const labProductSignalsPorts = createLabProductSignalsPorts();
const nativeProductSignalsPorts = nativeEngineHost
  ? createNativeProductSignalsPorts({
    host: nativeEngineHost,
    profileId,
  })
  : labProductSignalsPorts;
const resolvedProductSignals = resolveDesktopUiProductSignalsPorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labProductSignalsPorts,
  nativePorts: nativeProductSignalsPorts,
});

/** RSP1b / TPS1b — lab peer-bus + L0 DM-carrier wrap (WebView partitions) · Pass invent false. */
const labReactionSyncPorts = attachTrustedPeerReactionCarrier({
  ports: createLabReactionSyncPorts(),
  carrier: remasterDmCarrier,
  selfPeerId: expectedPublicKeyHex || "",
  resolveSelfPeerId: resolveRemasterSelfPeerId,
  resolvePeerTrustState: resolveRemasterPeerTrustState,
});
/** TPS1b — lab peer-bus + L0 DM-carrier wrap (WebView partitions) · Pass invent false. */
const labPeerSignalsWirePorts = attachTrustedPeerSignalsCarrier({
  ports: createLabPeerSignalsWirePorts(),
  carrier: remasterDmCarrier,
  selfPeerId: expectedPublicKeyHex || "",
  resolveSelfPeerId: resolveRemasterSelfPeerId,
  resolvePeerTrustState: resolveRemasterPeerTrustState,
});

/** R27 — DM tombstones read-only: lab empty · native dm.listTombstones. */
const labDmTombstonesPorts = createLabDmTombstonesPorts();
const nativeDmTombstonesPorts = nativeEngineHost
  ? createNativeDmTombstonesPorts({
    host: nativeEngineHost,
    profileId,
  })
  : labDmTombstonesPorts;
const resolvedDmTombstones = resolveDesktopUiDmTombstonesPorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labDmTombstonesPorts,
  nativePorts: nativeDmTombstonesPorts,
});

/** R28 — outbox due read-only: lab empty · native dm.listOutboxDue. */
const labOutboxDuePorts = createLabOutboxDuePorts();
const nativeOutboxDuePorts = nativeEngineHost
  ? createNativeOutboxDuePorts({
    host: nativeEngineHost,
    profileId,
  })
  : labOutboxDuePorts;
const resolvedOutboxDue = resolveDesktopUiOutboxDuePorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labOutboxDuePorts,
  nativePorts: nativeOutboxDuePorts,
});

/** R29 / K63 — DR session meta read-only: lab empty · native via DrStorePorts. */
const labDrSessionMetaPorts = createLabDrSessionMetaPorts();
const nativeDrSessionMetaPorts = nativeEngineHost
  ? createNativeDrSessionMetaPorts({
    host: nativeEngineHost,
    profileId,
  })
  : labDrSessionMetaPorts;
const resolvedDrSessionMeta = resolveDesktopUiDrSessionMetaPorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labDrSessionMetaPorts,
  nativePorts: nativeDrSessionMetaPorts,
});

/**
 * R3/R5/R3c/R5d + Hub CX — VoicePorts resolve: lab for CI/Node/LAB_STUBS ·
 * webrtc when RTCPeerConnection exists (vite stranger) or WEBRTC_VOICE=1 ·
 * WEBRTC_VOICE=0 forces lab · signaling: host T3 + Obscur-Nostr + BC + Tauri ·
 * BC alone dies across partitions · Nostr reuses trusted A↔B face · ≠ AV Pass invent.
 */
const labVoicePorts = createLabVoicePorts({
  ringTimeoutMs: REMASTER_OUTGOING_RING_TIMEOUT_MS,
});
const webrtcVoiceOptIn = readDesktopUiWebrtcVoiceOptIn();
const voiceEngineHost = !forceLabStubs ? nativeEngineHost : null;
const voiceSignalingAllowed = Boolean(expectedPublicKeyHex) && webrtcVoiceOptIn !== false;
const hostVoiceSignaling = voiceSignalingAllowed && voiceEngineHost
  ? createDeliverVoiceSignalingPort({
    deliver: createHostT3VoiceDeliver({
      host: voiceEngineHost,
      profileId,
      deliverHomeEnvelope: nativeHomeDeliver,
    }),
  })
  : null;
/** Obscur-Nostr carrier for SDP/ICE · same public relays as trusted DMs · hide via voice-signal prefix. */
const nostrVoiceSignaling = voiceSignalingAllowed
  ? createDeliverVoiceSignalingPort({
    deliver: async ({ peerId, plaintext }) => {
      const sent = await sendRemasterNostrDm({
        profileId,
        conversationId: peerId,
        body: plaintext,
        senderPubkey: expectedPublicKeyHex,
        wire: remasterNostrWire,
      });
      if (!sent.ok) {
        throw new Error(sent.error ?? "nostr_voice_signal_failed");
      }
    },
  })
  : null;
/** Always attach shared BC when allowed — dual-profile same-origin hitch · host alone can miss B. */
const broadcastVoiceSignaling = voiceSignalingAllowed
  ? createBroadcastChannelVoiceSignalingPort({ profileId })
  : null;
/** Cross-partition dual-profile · same pattern as DM Tauri event carrier. */
const tauriVoiceSignaling = voiceSignalingAllowed
  ? createTauriEventVoiceSignalingPort()
  : null;
const voiceSignaling = composeVoiceSignalingPorts([
  hostVoiceSignaling,
  nostrVoiceSignaling,
  broadcastVoiceSignaling,
  tauriVoiceSignaling,
]) ?? undefined;
const voiceSignalingKind = voiceSignaling
  ? (
    [hostVoiceSignaling, nostrVoiceSignaling, broadcastVoiceSignaling, tauriVoiceSignaling]
      .filter(Boolean).length > 1
      ? "composed"
      : hostVoiceSignaling || nostrVoiceSignaling
        ? "host"
        : tauriVoiceSignaling
          ? "tauri_event"
          : "broadcast"
  )
  : "none";
const webrtcVoicePorts = createWebrtcVoicePorts({
  selfPeerId: expectedPublicKeyHex || undefined,
  signaling: voiceSignaling,
  ringTimeoutMs: REMASTER_OUTGOING_RING_TIMEOUT_MS,
});
const resolvedVoice = resolveDesktopUiVoicePorts({
  forceLabStubs,
  webrtcVoiceOptIn,
  labPorts: labVoicePorts,
  webrtcPorts: webrtcVoicePorts,
});

const remasterDemoFace = evaluateRemasterDemoFace();

export function App() {
  const [titleBarChrome, setTitleBarChrome] = useState<RemasterTitleBarChrome | null>(null);

  return (
    <RemasterI18nProvider profileId={profileId}>
      <div
        className="app-frame"
        data-testid="app-frame"
        data-obscur-visual={HUMAN_FIRST_HFR24_STAMP}
        data-demo-face={remasterDemoFace.demoFace ? "true" : "false"}
        data-hfr-demo-kit="hfr5"
        data-voice-source={resolvedVoice.source}
        data-voice-signaling={voiceSignalingKind}
      >
        <TitleBar chrome={titleBarChrome} />
        <RemasterToastHost />
        <main className="shell shell-wide">
          <AuthDoor
            profileId={profileId}
            expectedPublicKeyHex={expectedPublicKeyHex}
            deviceUnlock={resolvedDeviceUnlock.port}
            onTitleBarChromeChange={setTitleBarChrome}
            renderShell={({ onLock }) => (
              <Suspense
                fallback={(
                  <RemasterStageLoading
                    className="shell-loading"
                    testId="private-trust-home-suspense"
                    visual="lh1"
                    label="Loading"
                  />
                )}
              >
                <PrivateTrustHome
                  ports={remasterPrivateTrustPorts}
                  trustPorts={resolvedTrust.ports}
                  dmCarrier={remasterDmCarrier ?? undefined}
                  nostrWire={remasterNostrWire}
                  continuityPorts={resolvedContinuity.ports}
                  accountSyncPorts={resolvedAccountSync.ports}
                  quarantinePorts={resolvedQuarantine.ports}
                  casBlobTransport={remasterCasBlobTransport}
                  fileTransferWire={remasterFileTransferWire}
                  voicePorts={resolvedVoice.ports}
                  joinedGroupsPorts={resolvedJoinedGroups.ports}
                  multipartyWire={remasterMultipartyWire}
                  demoFace={remasterDemoFace.demoFace}
                  configuredRelayUrlsPorts={resolvedConfiguredRelayUrls.ports}
                  relayCheckpointsPorts={resolvedRelayCheckpoints.ports}
                  vaultMediaIndexPorts={resolvedVaultMediaIndex.ports}
                  callRecordsPorts={resolvedCallRecords.ports}
                  messageSearchPorts={resolvedMessageSearch.ports}
                  profileWipePorts={resolvedProfileWipe.ports}
                  productSignalsPorts={resolvedProductSignals.ports}
                  reactionSyncPorts={labReactionSyncPorts}
                  peerSignalsWirePorts={labPeerSignalsWirePorts}
                  dmTombstonesPorts={resolvedDmTombstones.ports}
                  outboxDuePorts={resolvedOutboxDue.ports}
                  drSessionMetaPorts={resolvedDrSessionMeta.ports}
                  profileId={profileId}
                  selfPubkey={resolveRemasterSelfPeerId() || expectedPublicKeyHex || undefined}
                  onLock={onLock}
                />
              </Suspense>
            )}
          />
        </main>
      </div>
    </RemasterI18nProvider>
  );
}
