import { lazy, Suspense, useState } from "react";
import { AuthDoor } from "./auth/AuthDoor";
import { createLabDeviceUnlockPort, LAB_AUTH_DOOR_DEFAULTS } from "./auth/lab-device-unlock-port";
import { resolveDesktopUiDeviceUnlockPort } from "./auth/resolve-device-unlock-port";
import { createVitePassphraseDeviceUnlockHandlers, readViteIdentityRecord } from "./auth/vite-passphrase-device-unlock";
import { createViteNativeDeviceUnlockPort } from "./auth/vite-native-device-unlock";
import { createLabContinuityPorts } from "./continuity/lab-continuity-ports";
import { resolveDesktopUiContinuityPorts } from "./continuity/resolve-continuity-ports";
import { createViteContinuityPorts } from "./continuity/vite-continuity-ports";
import { createLabPrivateTrustHomePorts } from "./private-trust/lab-private-trust-ports";
import { createNativePrivateTrustHomePorts } from "./private-trust/native-private-trust-ports";
import { resolveDesktopUiPrivateTrustHomePorts } from "./private-trust/resolve-private-trust-ports";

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
import { evaluateRemasterDemoFace } from "./shell/remaster-demo-face";
import { TitleBar } from "./shell/TitleBar";
import {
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
import { resolveDesktopUiProfileWipePorts } from "./settings/resolve-profile-wipe-ports";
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
  createLabProductSignalsPorts,
  createNativeProductSignalsPorts,
  resolveDesktopUiProductSignalsPorts,
} from "./product-signals";
import { createLabTrustPorts } from "./trust/lab-trust-ports";
import {
  createBroadcastChannelVoiceSignalingPort,
  createDeliverVoiceSignalingPort,
  createHostT3VoiceDeliver,
  createLabCallRecordsPorts,
  createLabVoicePorts,
  createNativeCallRecordsPorts,
  createWebrtcVoicePorts,
  readDesktopUiWebrtcVoiceOptIn,
  REMASTER_OUTGOING_RING_TIMEOUT_MS,
  resolveDesktopUiCallRecordsPorts,
  resolveDesktopUiVoicePorts,
} from "./voice";
import { createNativeTrustPorts } from "./trust/native-trust-ports";
import { resolveDesktopUiTrustPorts } from "./trust/resolve-trust-ports";

/**
 * Cut 4.4 / 8–11 / PT1–PT2 — prefer-native App + Continuity + Trust CRM + product-depth Auth/Home.
 * Lab stubs only when OBSCUR_DESKTOP_UI_LAB_STUBS=1 or host absent.
 * Soft L3 / Continuity Pass not claimed · DM ≠ contact.
 */

const forceLabStubs = readDesktopUiLabStubsForced();
const isNativeRuntime = detectDesktopUiNativeRuntime();
const profileId = LAB_AUTH_DOOR_DEFAULTS.profileId;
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

const labPrivateTrustPorts = createLabPrivateTrustHomePorts({
  preferPrivateDc: true,
  profileId,
});

/** K5e — shared native host; H-dc deliver prefers kernel private_dc carrier when present. */
const nativeEngineHost = isNativeRuntime ? createViteTauriEngineHost() : null;
const nativeHomeDeliver = createViteHomeEnvelopeDeliver({
  profileId,
  host: nativeEngineHost,
});

const nativePrivateTrustPorts = nativeEngineHost
  ? createNativePrivateTrustHomePorts({
    host: nativeEngineHost,
    profileId,
    preferPrivateDc: true,
    deliverHomeEnvelope: nativeHomeDeliver,
  })
  : labPrivateTrustPorts;

const resolvedPrivateTrust = resolveDesktopUiPrivateTrustHomePorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labPrivateTrustPorts,
  nativePorts: nativePrivateTrustPorts,
});

/** Cut 8.4 — Continuity prefer-native (vite seal) vs lab stub. */
const labContinuityPorts = createLabContinuityPorts();
const viteContinuityPorts = createViteContinuityPorts({ profileId });
const resolvedContinuity = resolveDesktopUiContinuityPorts({
  isNativeRuntime,
  forceLabStubs,
  labPorts: labContinuityPorts,
  nativePorts: viteContinuityPorts,
});

/** PT1 / PT3 — Trust CRM + H-dc invite prefer-native vs lab memory. */
const labTrustPorts = createLabTrustPorts({
  selfPubkey: expectedPublicKeyHex || undefined,
  /** Hub CX — vite CRM residue across reload (≠ Soft L3 invent). */
  profileId,
});
const nativeTrustPorts = nativeEngineHost
  ? createNativeTrustPorts({
    host: nativeEngineHost,
    profileId,
    selfPubkey: expectedPublicKeyHex || undefined,
    deliverHomeEnvelope: nativeHomeDeliver,
  })
  : labTrustPorts;
/**
 * Remaster Vite passphrase unlock does not open SQLite (Cut 3 fence).
 * Prefer lab Trust CRM so Soft L3 remaster dual-CDP leave→demote can run.
 * Soft L3 Fixed still owes Soft L3 exclusive mesh Pass + named ask.
 */
const remasterTrustCrmUsesLab = true;
const resolvedTrust = resolveDesktopUiTrustPorts({
  isNativeRuntime,
  forceLabStubs: forceLabStubs || remasterTrustCrmUsesLab,
  labPorts: labTrustPorts,
  nativePorts: nativeTrustPorts,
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

/** R5m — lab remaster multiparty wire (shared store) · native workspace.listGroups. */
const remasterMultipartyWire = createRemasterMultipartyWire({
  /** Hub CX — vite rooms residue across reload (≠ multiparty sync Pass). */
  profileId,
});
const labJoinedGroupsPorts = remasterMultipartyWire.remasterPorts;
const nativeJoinedGroupsPorts = nativeEngineHost
  ? createNativeJoinedGroupsPorts({
    host: nativeEngineHost,
    profileId,
  })
  : labJoinedGroupsPorts;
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

/** R26 — profile wipe: lab no-op · native persistence.wipeProfileLocalData. */
const labProfileWipePorts = createLabProfileWipePorts(profileId);
const nativeProfileWipePorts = nativeEngineHost
  ? createNativeProfileWipePorts({
    host: nativeEngineHost,
    profileId,
  })
  : labProfileWipePorts;
const resolvedProfileWipe = resolveDesktopUiProfileWipePorts({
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
 * WEBRTC_VOICE=0 forces lab · signaling: host T3 · else BroadcastChannel ·
 * ≠ live multi-device mesh invent · ≠ SFU video Pass.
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
const broadcastVoiceSignaling = voiceSignalingAllowed && !hostVoiceSignaling
  ? createBroadcastChannelVoiceSignalingPort({ profileId })
  : null;
const voiceSignaling = hostVoiceSignaling ?? broadcastVoiceSignaling ?? undefined;
const voiceSignalingKind = hostVoiceSignaling
  ? "host"
  : broadcastVoiceSignaling
    ? "broadcast"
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
    <div
      className="app-frame"
      data-testid="app-frame"
      data-demo-face={remasterDemoFace.demoFace ? "true" : "false"}
      data-hfr-demo-kit="hfr5"
      data-voice-source={resolvedVoice.source}
      data-voice-signaling={voiceSignalingKind}
    >
      <TitleBar chrome={titleBarChrome} />
      <main className="shell shell-wide">
        <AuthDoor
          profileId={profileId}
          expectedPublicKeyHex={expectedPublicKeyHex}
          deviceUnlock={resolvedDeviceUnlock.port}
          onTitleBarChromeChange={setTitleBarChrome}
          renderShell={({ onLock }) => (
            <Suspense
              fallback={(
                <div className="shell-loading muted" data-testid="private-trust-home-suspense" data-obscur-visual="hfr2">
                  Loading…
                </div>
              )}
            >
              <PrivateTrustHome
                ports={resolvedPrivateTrust.ports}
                trustPorts={resolvedTrust.ports}
                continuityPorts={resolvedContinuity.ports}
                quarantinePorts={resolvedQuarantine.ports}
                casBlobTransport={remasterFileTransferWire.remasterFetchTransport}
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
                dmTombstonesPorts={resolvedDmTombstones.ports}
                outboxDuePorts={resolvedOutboxDue.ports}
                drSessionMetaPorts={resolvedDrSessionMeta.ports}
                profileId={profileId}
                selfPubkey={expectedPublicKeyHex || undefined}
                onLock={onLock}
              />
            </Suspense>
          )}
        />
      </main>
    </div>
  );
}
