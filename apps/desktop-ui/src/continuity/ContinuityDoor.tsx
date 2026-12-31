import { Fragment, useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";
import { Button } from "@dweb/ui-kit/button";
import { toast } from "@dweb/ui-kit/toast";
import { copyMessagePlaintext } from "../private-trust/copy-message-plaintext";
import type { ContinuityPorts } from "./ports";
import { describeContinuityPeerPairingHonesty } from "./continuity-peer-pairing-honesty";
import { CONTINUITY_TIER_LABELS } from "./continuity-tiers";
import { ContinuityAccountSyncCard } from "./ContinuityAccountSyncCard";
import { ContinuityBackupCard } from "./ContinuityBackupCard";
import { ContinuityDeviceDeltaCard } from "./ContinuityDeviceDeltaCard";
import { ContinuityDeviceRow } from "./ContinuityDeviceRow";
import { ContinuityEmptyState } from "./ContinuityEmptyState";
import { ContinuityLiveRestoreL3ReadinessPanel } from "./ContinuityLiveRestoreL3ReadinessPanel";
import { ContinuityPassReadinessPanel } from "./ContinuityPassReadinessPanel";
import { ContinuityProductHeader } from "./ContinuityProductHeader";
import { ContinuityScopeNav } from "./ContinuityScopeNav";
import { ContinuitySummaryStrip } from "./ContinuitySummaryStrip";
import type { AccountSpineSyncPorts } from "../account-sync/ports";
import {
  HUMAN_FIRST_HFR20_STAMP,
  type ContinuityScopeId,
} from "../human-first-remaster-hfr20";
import { useRemasterI18n } from "../i18n";
import { RemasterBusyProgress } from "../shell/RemasterBusyProgress";
import { UI_UX_WRAP_WAVE1_STAMP } from "../ui-ux-wrap-wave1";
import { ACCOUNT_SPINE_CONTINUITY_AS3_STAMP } from "../account-spine-continuity-as3";
import {
  ACCOUNT_SPINE_SYNC_AS4_STAMP,
  ACCOUNT_SPINE_SYNC_AS4B_STAMP,
} from "../account-spine-sync-as4";
import { AS4B_CONFLICT_POLICY_ID } from "../account-sync/as4b-conflict-policy";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { STRANGER_FIRST_IMPRESSION_WAVE5_STAMP } from "../stranger-first-impression-wave5-continuity";
import { SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP } from "../settings/settings-continuity-densify-scd1";

/**
 * Cut 7–15 / OB4 / PD6 — Continuity product door (methods available ≠ Continuity Pass).
 * Unlock ≠ Continuity. Soft L3 paused · grants ≠ invent CRM · ≠ Tor Verified.
 */

declare global {
  interface Window {
    /** M4b L3 soak / lab evaluate hook · ≠ Continuity Pass invent */
    __OBSCUR_CONTINUITY_PORTS__?: ContinuityPorts;
  }
}

export type ContinuityDoorProps = Readonly<{
  ports: ContinuityPorts;
  /** AS4b — Plane A account-state sync · claimable false. */
  accountSyncPorts?: AccountSpineSyncPorts;
  /** Hosted inside Settings · skip standalone product-door chrome. */
  embedded?: boolean;
  /** U-demo — remaster stranger demo face. */
  demoFace?: boolean;
}>;

export function ContinuityDoor(props: ContinuityDoorProps) {
  const { t } = useRemasterI18n();
  const embedded = props.embedded === true;
  const strangerFace = props.demoFace === true;
  useEffect(() => {
    window.__OBSCUR_CONTINUITY_PORTS__ = props.ports;
    return () => {
      if (window.__OBSCUR_CONTINUITY_PORTS__ === props.ports) {
        delete window.__OBSCUR_CONTINUITY_PORTS__;
      }
    };
  }, [props.ports]);

  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [continuityScope, setContinuityScope] = useState<ContinuityScopeId>("backup");
  useEffect(() => {
    if (strangerFace && continuityScope === "lab") {
      setContinuityScope("backup");
    }
  }, [strangerFace, continuityScope]);
  const [continuityPassphrase, setContinuityPassphrase] = useState("");
  const [devicePassphrase, setDevicePassphrase] = useState("");
  const [transferOfferJson, setTransferOfferJson] = useState("");
  const [transferCode, setTransferCode] = useState("");
  const [lastOfferJson, setLastOfferJson] = useState<string | null>(null);
  const [lastOfferCode, setLastOfferCode] = useState<string | null>(null);
  const [deviceLabel, setDeviceLabel] = useState("");
  const [linkedDevices, setLinkedDevices] = useState(() => props.ports.listLinkedDevices());
  const [backfillReport, setBackfillReport] = useState(() => props.ports.getLastHomeBackfillReport());
  const [peerGrants, setPeerGrants] = useState(() => props.ports.listPeerHistoryGrants());
  const [grantRecipient, setGrantRecipient] = useState("");
  const [grantOfferJson, setGrantOfferJson] = useState("");
  const [grantCode, setGrantCode] = useState("");
  const [lastGrantOfferJson, setLastGrantOfferJson] = useState<string | null>(null);
  const [lastGrantCode, setLastGrantCode] = useState<string | null>(null);
  const [pairOfferJson, setPairOfferJson] = useState("");
  const [pairCode, setPairCode] = useState("");
  const [lastPairOfferJson, setLastPairOfferJson] = useState<string | null>(null);
  const [lastPairCode, setLastPairCode] = useState<string | null>(null);
  const [activePairing, setActivePairing] = useState(() => props.ports.getActivePairingSession());
  const [deviceDeltas, setDeviceDeltas] = useState(() => (
    props.ports.listDeviceDeltaRecords?.() ?? []
  ));
  const [deltaTargetDeviceId, setDeltaTargetDeviceId] = useState("");
  const [deltaOfferJson, setDeltaOfferJson] = useState("");
  const [deltaCode, setDeltaCode] = useState("");
  const [lastDeltaOfferJson, setLastDeltaOfferJson] = useState<string | null>(null);
  const [lastDeltaCode, setLastDeltaCode] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const passphraseRef = useRef<HTMLInputElement | null>(null);
  const inventory = props.ports.getInventory();
  const honesty = props.ports.getHonesty();
  const peerPairingHonesty = describeContinuityPeerPairingHonesty({
    peerGrantCount: peerGrants.length,
    activePairingSessionId: activePairing?.sessionId ?? null,
  });

  const focusExport = useCallback(() => {
    setContinuityScope("backup");
    queueMicrotask(() => {
      passphraseRef.current?.focus();
      passphraseRef.current?.scrollIntoView({ block: "nearest" });
    });
  }, []);

  const refreshLinkedDevices = () => {
    setLinkedDevices(props.ports.listLinkedDevices());
  };

  const refreshBackfillReport = () => {
    setBackfillReport(props.ports.getLastHomeBackfillReport());
  };

  const refreshPeerGrants = () => {
    setPeerGrants(props.ports.listPeerHistoryGrants());
  };

  const refreshPairing = () => {
    setActivePairing(props.ports.getActivePairingSession());
  };

  const refreshDeviceDeltas = () => {
    setDeviceDeltas(props.ports.listDeviceDeltaRecords?.() ?? []);
  };

  const onCreatePairing = () => {
    setStatus(null);
    const result = props.ports.createPairingSession();
    refreshPairing();
    if (result.ok && result.session) {
      setLastPairOfferJson(result.session.offerJson);
      setLastPairCode(result.session.transferCode);
      setStatus(`Pair offer ok · code=${result.session.transferCode} (hashes only · ≠ live sync · ≠ Continuity Pass)`);
    } else {
      setStatus(result.error ?? result.reasonCode ?? "Pair offer refused");
    }
  };

  const onAcceptPairing = () => {
    setStatus(null);
    const result = props.ports.acceptPairingSession({
      offerJson: pairOfferJson,
      transferCode: pairCode,
    });
    refreshPairing();
    if (result.ok && result.session) {
      setStatus(`Pair accept ok · session=${result.session.sessionId} (≠ live sync · ≠ Continuity Pass)`);
    } else {
      setStatus(result.error ?? result.reasonCode ?? "Pair accept refused");
    }
  };

  const onEndPairing = () => {
    props.ports.endPairingSession();
    refreshPairing();
    setStatus("Pairing session ended (≠ Continuity Pass)");
  };

  const onCreateDeviceDelta = () => {
    setStatus(null);
    if (!props.ports.createDeviceDeltaOffer) {
      setStatus("Device deltas unavailable on this adapter · ≠ Continuity Pass");
      return;
    }
    const target = deltaTargetDeviceId.trim()
      || linkedDevices.find((row) => !row.revokedAtUnixMs)?.deviceId
      || "";
    const result = props.ports.createDeviceDeltaOffer({ targetDeviceId: target });
    refreshDeviceDeltas();
    if (result.ok && result.deltaOfferJson && result.transferCode) {
      setLastDeltaOfferJson(result.deltaOfferJson);
      setLastDeltaCode(result.transferCode);
      setDeltaTargetDeviceId("");
      setStatus(
        `Cut16 delta offer ok · code=${result.transferCode} · liveDeltaSyncClaimable=false · ≠ Continuity Pass`,
      );
    } else {
      setStatus(result.error ?? result.reasonCode ?? "Device delta create refused");
    }
  };

  const onAcceptDeviceDelta = () => {
    setStatus(null);
    if (!props.ports.acceptDeviceDeltaOffer) {
      setStatus("Device deltas unavailable on this adapter · ≠ Continuity Pass");
      return;
    }
    const result = props.ports.acceptDeviceDeltaOffer({
      offerJson: deltaOfferJson,
      transferCode: deltaCode,
    });
    refreshDeviceDeltas();
    if (result.ok && result.record) {
      setStatus(
        `Cut16 delta accepted · ${result.record.deltaId} · liveDeltaSyncClaimable=false · ≠ Continuity Pass`,
      );
    } else {
      setStatus(result.error ?? result.reasonCode ?? "Device delta accept refused");
    }
  };

  const onExport = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const result = await props.ports.exportSealedSnapshot({
        continuityPassphrase,
        devicePassphrase: devicePassphrase.trim() || undefined,
      });
      if (result.ok) {
        setStatus(`Export ok · honesty=${result.honesty}`);
        toast.success("Backup exported on this device", { title: "Continuity" });
      } else {
        const detail = result.error ?? result.reasonCode ?? "Export refused";
        setStatus(detail);
        toast.error(detail, { title: "Export failed" });
      }
    } finally {
      setBusy(false);
    }
  };

  const onPublishAccountState = async () => {
    if (!props.accountSyncPorts) {
      setStatus("Account sync ports unavailable · claimable false");
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const result = await props.accountSyncPorts.publishAccountState({
        continuityPassphrase,
        devicePassphrase: devicePassphrase.trim() || undefined,
      });
      const detail = result.ok
        ? `Account state publish · ${result.carrier} · claimable=false · ${result.eventId ?? result.homeBackupId ?? "ok"}`
        : (result.error ?? result.reasonCode ?? "Account sync publish refused");
      setStatus(detail);
      if (result.ok) {
        toast.success("Account state published", { title: "Account sync" });
      } else {
        toast.error(detail, { title: "Account sync" });
      }
    } finally {
      setBusy(false);
    }
  };

  const onRestoreAccountState = async () => {
    if (!props.accountSyncPorts) {
      setStatus("Account sync ports unavailable · claimable false");
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const result = await props.accountSyncPorts.restoreAccountState({
        continuityPassphrase,
        devicePassphrase: devicePassphrase.trim() || undefined,
      });
      const detail = result.ok
        ? `Account state restore · ${result.carrier} · claimable=false`
        : (result.error ?? result.reasonCode ?? "Account sync restore refused");
      setStatus(detail);
      if (result.ok) {
        toast.success("Account state restored", { title: "Account sync" });
      } else {
        toast.error(detail, { title: "Account sync" });
      }
    } finally {
      setBusy(false);
    }
  };

  const onPublishHome = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const result = await props.ports.publishSealedSnapshotToHome({
        continuityPassphrase,
        devicePassphrase: devicePassphrase.trim() || undefined,
      });
      setStatus(result.ok
        ? `Home publish ok · id=${result.homeBackupId ?? "?"} · honesty=${result.honesty}`
        : (result.error ?? result.reasonCode ?? "Home publish refused"));
    } finally {
      setBusy(false);
    }
  };

  const onRestoreHome = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const result = await props.ports.restoreSealedSnapshotFromHome({
        continuityPassphrase,
      });
      if (result.ok) {
        setStatus(`Home restore ok · honesty=${result.honesty}`);
        toast.success("Home restore finished on this device", { title: "Continuity" });
      } else {
        const detail = result.error ?? result.reasonCode ?? "Home restore refused";
        setStatus(detail);
        toast.error(detail, { title: "Restore failed" });
      }
    } finally {
      setBusy(false);
    }
  };

  const onCreateTransferOffer = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const result = await props.ports.createDeviceTransferOffer({
        continuityPassphrase,
        devicePassphrase: devicePassphrase.trim() || undefined,
      });
      if (result.ok && result.transferOfferJson && result.transferCode) {
        setLastOfferJson(result.transferOfferJson);
        setLastOfferCode(result.transferCode);
        setStatus(`M4 offer ok · code=${result.transferCode} · honesty=${result.honesty}`);
      } else {
        setStatus(result.error ?? result.reasonCode ?? "M4 offer refused");
      }
    } finally {
      setBusy(false);
    }
  };

  const onAcceptTransferOffer = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const result = await props.ports.acceptDeviceTransferOffer({
        continuityPassphrase,
        transferOfferJson,
        transferCode,
      });
      setStatus(result.ok
        ? `M4 accept ok · honesty=${result.honesty}`
        : (result.error ?? result.reasonCode ?? "M4 accept refused"));
      if (result.ok) {
        refreshLinkedDevices();
      }
    } finally {
      setBusy(false);
    }
  };

  const onEnrollDevice = () => {
    try {
      const enrolled = props.ports.enrollThisDevice({
        label: deviceLabel.trim() || undefined,
      });
      setDeviceLabel("");
      refreshLinkedDevices();
      setStatus(`M5 enroll ok · ${enrolled.deviceId} (registry ≠ live sync)`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "M5 enroll refused");
    }
  };

  const onRevokeDevice = (deviceId: string) => {
    const revoked = props.ports.revokeLinkedDevice(deviceId);
    refreshLinkedDevices();
    setStatus(revoked
      ? `M5 revoke marked · ${deviceId}`
      : `M5 revoke missed · ${deviceId}`);
  };

  const onBackfillHome = async () => {
    setBusy(true);
    setStatus(null);
    try {
      const result = await props.ports.backfillFromPrivateHome();
      refreshBackfillReport();
      if (result.ok && result.report) {
        setStatus(
          `M6 backfill ok · conv=${result.report.conversationCount} · env=${result.report.envelopeCount} · droppedPlain=${result.report.droppedPlaintextCount} (opaque only · ≠ invent CRM)`,
        );
      } else {
        setStatus(result.error ?? result.reasonCode ?? "M6 backfill refused");
      }
    } finally {
      setBusy(false);
    }
  };

  const onCreatePeerGrant = () => {
    setStatus(null);
    const result = props.ports.createPeerHistoryGrant({
      recipientPublicKeyHex: grantRecipient,
    });
    refreshPeerGrants();
    if (result.ok && result.grantOfferJson && result.transferCode) {
      setLastGrantOfferJson(result.grantOfferJson);
      setLastGrantCode(result.transferCode);
      setGrantRecipient("");
      setStatus(`Peer grant ok · code=${result.transferCode} (opaque · ≠ invent CRM)`);
    } else {
      setStatus(result.error ?? result.reasonCode ?? "Peer grant refused");
    }
  };

  const onAcceptPeerGrant = () => {
    setStatus(null);
    const result = props.ports.acceptPeerHistoryGrant({
      grantOfferJson,
      transferCode: grantCode,
    });
    refreshPeerGrants();
    if (result.ok && result.record) {
      setStatus(`Peer grant accepted · ${result.record.grantId} (residue only · ≠ Soft L3 invent)`);
    } else {
      setStatus(result.error ?? result.reasonCode ?? "Peer grant accept refused");
    }
  };

  const onImportClick = () => {
    fileInputRef.current?.click();
  };

  const onImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const raw = await file.text();
      const result = await props.ports.importSealedSnapshot(raw, {
        continuityPassphrase,
      });
      setStatus(result.ok
        ? `Import ok · honesty=${result.honesty}`
        : (result.error ?? result.reasonCode ?? "Import refused"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section
      className={
        embedded
          ? `continuity-door continuity-door--embedded continuity-door--sfi5 continuity-door--pb8v1 continuity-door--${SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP}${strangerFace ? " continuity-door--stranger" : ""}`
          : `continuity-door continuity-door--sfi5 continuity-door--pb8v1 product-door product-door-surface${strangerFace ? " continuity-door--stranger" : ""}`
      }
      data-testid="continuity-door"
      data-as3={ACCOUNT_SPINE_CONTINUITY_AS3_STAMP}
      data-as4={ACCOUNT_SPINE_SYNC_AS4_STAMP}
      data-as4b={ACCOUNT_SPINE_SYNC_AS4B_STAMP}
      data-as4b-conflict-policy={AS4B_CONFLICT_POLICY_ID}
      data-sfi5={STRANGER_FIRST_IMPRESSION_WAVE5_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-scd1={embedded ? SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP : undefined}
      data-stranger-first={strangerFace ? "true" : "false"}
      data-continuity-embedded={embedded ? "true" : "false"}
      data-obscur-visual={`${HUMAN_FIRST_HFR20_STAMP} ${UI_UX_WRAP_WAVE1_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE5_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}${embedded ? ` ${SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP}` : ""}`}
      data-uxw1={UI_UX_WRAP_WAVE1_STAMP}
      data-busy={busy ? "true" : "false"}
    >
      {embedded ? null : <ContinuityProductHeader />}
      {busy ? (
        <RemasterBusyProgress
          indeterminate
          label="Working on this device…"
          testId="continuity-busy-progress"
        />
      ) : null}
      <ContinuitySummaryStrip
        honesty={honesty}
        linkedDeviceCount={linkedDevices.length}
        presentTierCount={inventory.tiersPresent.length}
      />

      {embedded ? (
        <h3 className="sr-only" data-testid="continuity-door-title">{t("continuity.title")}</h3>
      ) : (
        <header className="continuity-door-header" data-door-duplicate-header="true" data-lab-soak-panel="true">
          <h2 data-testid="continuity-door-title">{t("continuity.title")}</h2>
          <p className="continuity-door-sub" data-testid="continuity-door-sub">
            {t("continuity.sub")}
          </p>
        </header>
      )}

      <ContinuityScopeNav
        active={continuityScope}
        disabled={busy}
        deviceCount={linkedDevices.length}
        onChange={setContinuityScope}
        hideLab={strangerFace}
      />

      {continuityScope === "backup" ? (
        <div
          className={embedded
            ? `continuity-backup-composition continuity-backup-composition--${SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP}`
            : undefined}
          data-testid={embedded ? "continuity-backup-composition" : undefined}
          data-scd1={embedded ? SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP : undefined}
        >
          {honesty === "empty" ? (
            <ContinuityEmptyState
              onFocusExport={focusExport}
              exportAvailable={typeof props.ports.exportSealedSnapshot === "function"}
            />
          ) : null}
          <ContinuityBackupCard
            busy={busy}
            continuityPassphrase={continuityPassphrase}
            devicePassphrase={devicePassphrase}
            passphraseRef={passphraseRef}
            onContinuityPassphraseChange={setContinuityPassphrase}
            onDevicePassphraseChange={setDevicePassphrase}
            onExport={() => { void onExport(); }}
            onImport={onImportClick}
            compactSecrets={strangerFace}
            secondaryActions={strangerFace ? (
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                hidden
                data-testid="continuity-import-file"
                onChange={(event) => void onImportFile(event)}
              />
            ) : (
              <>
                <button
                  type="button"
                  disabled={busy}
                  data-testid="continuity-publish-home"
                  onClick={() => void onPublishHome()}
                >
                  Publish to private home
                </button>
                <button
                  type="button"
                  disabled={busy}
                  data-testid="continuity-restore-home"
                  onClick={() => void onRestoreHome()}
                >
                  Restore from private home
                </button>
                <button
                  type="button"
                  disabled={busy}
                  data-testid="continuity-m4-create-offer"
                  onClick={() => void onCreateTransferOffer()}
                >
                  Create device transfer offer
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  hidden
                  data-testid="continuity-import-file"
                  onChange={(event) => void onImportFile(event)}
                />
              </>
            )}
            offerOut={strangerFace ? null : lastOfferJson && lastOfferCode ? (
<div className="continuity-m4-offer" data-testid="continuity-m4-offer-out">
          <p>Transfer code: <strong data-testid="continuity-m4-code-out">{lastOfferCode}</strong></p>
          <div className="continuity-actions">
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="continuity-m4-code-out-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext(lastOfferCode);
                  setStatus(ok ? "Copied transfer code" : "Copy unavailable");
                })();
              }}
            >
              Copy code
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="continuity-m4-offer-json-out-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext(lastOfferJson);
                  setStatus(ok ? "Copied offer JSON" : "Copy unavailable");
                })();
              }}
            >
              Copy offer JSON
            </Button>
          </div>
          <textarea
            readOnly
            rows={6}
            value={lastOfferJson}
            data-testid="continuity-m4-offer-json-out"
          />
        </div>
            ) : null}
          />
          {props.accountSyncPorts ? (
            <ContinuityAccountSyncCard
              busy={busy}
              honesty={props.accountSyncPorts.getHonesty()}
              strangerFace={strangerFace}
              onPublish={() => { void onPublishAccountState(); }}
              onRestore={() => { void onRestoreAccountState(); }}
            />
          ) : null}
        </div>
      ) : null}

      {continuityScope === "devices" ? (
        <div className="continuity-m5 continuity-devices-panel" data-testid="continuity-m5-registry">
          <h3 data-testid="continuity-linked-title">{t("continuity.linked.title")}</h3>
          <p className="continuity-door-sub" data-testid="continuity-enroll-sub">
            {strangerFace
              ? "Devices enrolled on this computer."
              : "Enroll/revoke list only — not live multi-device sync · ≠ Continuity Pass."}
          </p>
          <label data-testid="continuity-m5-device-label-caption">
            Device label
            <input
              type="text"
              data-testid="continuity-m5-label"
              value={deviceLabel}
              disabled={busy}
              onChange={(event) => setDeviceLabel(event.target.value)}
              placeholder="This laptop"
            />
            <span className="sr-only" data-testid="continuity-m5-label-placeholder">This laptop</span>
          </label>
          <div className="continuity-actions">
            <button
              type="button"
              disabled={busy}
              data-testid="continuity-m5-enroll"
              onClick={onEnrollDevice}
            >
              Enroll this device
            </button>
            <button
              type="button"
              disabled={busy}
              data-testid="continuity-m5-refresh"
              onClick={refreshLinkedDevices}
            >
              Refresh linked devices
            </button>
          </div>
          <p className="muted" data-testid="continuity-m5-devices-count" data-lab-soak-panel="true">
            Linked devices: {linkedDevices.length} {" · local registry · live multi-device sync invent not claimed"}
          </p>
          <ul data-testid="continuity-m5-list" className="continuity-device-list">
            {linkedDevices.length === 0 ? (
              <li className="muted" data-testid="continuity-devices-empty">No linked devices enrolled</li>
            ) : (
              linkedDevices.map((device) => (
                <ContinuityDeviceRow
                  key={device.deviceId}
                  device={device}
                  busy={busy}
                  onRevoke={onRevokeDevice}
                />
              ))
            )}
          </ul>
          {strangerFace ? (
            <p
              className="muted"
              data-testid="continuity-live-delta-not-offered"
            >
              Live device-delta sync is not offered. Move a sealed snapshot yourself from Backup.
            </p>
          ) : (
            <ContinuityDeviceDeltaCard
              busy={busy}
              linkedDevices={linkedDevices}
              deviceDeltas={deviceDeltas}
              deltaTargetDeviceId={deltaTargetDeviceId}
              lastDeltaOfferJson={lastDeltaOfferJson}
              lastDeltaCode={lastDeltaCode}
              liveDeltaSyncClaimable={false}
              canCreate={Boolean(props.ports.createDeviceDeltaOffer)}
              onDeltaTargetDeviceIdChange={setDeltaTargetDeviceId}
              onCreate={onCreateDeviceDelta}
              onRefresh={refreshDeviceDeltas}
            />
          )}
        </div>
      ) : null}

      {continuityScope === "pair" ? (
      <div className="continuity-pairing continuity-backup-card" data-testid="continuity-pairing">

        <h3 data-testid="continuity-pair-title">{t("continuity.pair.title")}</h3>
        <p className="continuity-door-sub" data-testid="continuity-pair-sub">
          Online pairing session — hashes only · ≠ live sync · ≠ Continuity Pass.
        </p>
        <p className="muted" data-testid="continuity-pair-product-honesty">
          {peerPairingHonesty.pairing}
        </p>
        <div className="continuity-actions">
          <button
            type="button"
            disabled={busy}
            data-testid="continuity-pair-create"
            onClick={onCreatePairing}
          >
            Pair device
          </button>
          <button
            type="button"
            disabled={busy}
            data-testid="continuity-pair-accept"
            onClick={onAcceptPairing}
          >
            Accept pair
          </button>
          <button
            type="button"
            disabled={busy || !activePairing}
            data-testid="continuity-pair-end"
            onClick={onEndPairing}
          >
            End pair session
          </button>
        </div>
        {lastPairCode ? (
          <p className="muted">
            Pair code: <strong data-testid="continuity-pair-code-out">{lastPairCode}</strong>
          </p>
        ) : null}
        {activePairing ? (
          <p className="muted" data-testid="continuity-pair-active">
            Active pair session · {activePairing.sessionId}
          </p>
        ) : null}
        <div
          className="continuity-pairing-lab"
          data-testid="continuity-pairing-lab"
          data-lab-soak-panel="true"
        >
          {lastPairOfferJson ? (
            <div data-testid="continuity-pair-out">
              <textarea
                readOnly
                rows={5}
                value={lastPairOfferJson}
                data-testid="continuity-pair-json-out"
              />
            </div>
          ) : null}
          <label data-testid="continuity-pair-json-label">
            Paste pair offer JSON
            <textarea
              rows={4}
              data-testid="continuity-pair-json-in"
              value={pairOfferJson}
              disabled={busy}
              onChange={(event) => setPairOfferJson(event.target.value)}
            />
          </label>
          <label data-testid="continuity-pair-code-in-label">
            Pair code
            <input
              type="text"
              inputMode="numeric"
              data-testid="continuity-pair-code-in"
              value={pairCode}
              disabled={busy}
              onChange={(event) => setPairCode(event.target.value)}
            />
          </label>
        </div>
      </div>
      ) : null}

      {continuityScope === "lab" ? (
        <div className="continuity-lab-scope" data-testid="continuity-lab-scope">
          <p
            className="continuity-honesty"
            data-testid="continuity-honesty"
          >
            Status: <strong data-testid="continuity-honesty-value">{honesty}</strong>
            {" "}(empty | restoring | partial | full)
          </p>
          <ContinuityPassReadinessPanel ports={props.ports} />
          <ContinuityLiveRestoreL3ReadinessPanel />
          <ul className="continuity-tiers">
            {inventory.tiersPresent.map((tier) => (
              <Fragment key={tier}>
                <li data-testid="continuity-tier-row">{tier}: {CONTINUITY_TIER_LABELS[tier]}</li>
              </Fragment>
            ))}
            {inventory.missingRequiredTiers.length > 0 ? (
              <li data-testid="continuity-missing-tiers">
                Missing C0: {inventory.missingRequiredTiers.join(", ")}
              </li>
            ) : null}
          </ul>
      <div className="continuity-m4-accept">
        <label data-testid="continuity-m4-offer-json-label">
          Paste M4 offer JSON
          <textarea
            rows={4}
            data-testid="continuity-m4-offer-json-in"
            value={transferOfferJson}
            disabled={busy}
            onChange={(event) => setTransferOfferJson(event.target.value)}
          />
        </label>
        <label data-testid="continuity-m4-code-in-label">
          Transfer code
          <input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            data-testid="continuity-m4-code-in"
            value={transferCode}
            disabled={busy}
            onChange={(event) => setTransferCode(event.target.value)}
          />
        </label>
        <button
          type="button"
          disabled={busy}
          data-testid="continuity-m4-accept"
          onClick={() => void onAcceptTransferOffer()}
        >
          Accept device transfer
        </button>

      </div>
      <div
        className="continuity-device-delta-lab continuity-backup-card"
        data-lab-soak-panel="true"
        data-testid="continuity-cut16-lab-accept"
        data-live-delta-sync-claimable="false"
      >
        <h3 data-testid="continuity-cut16-lab-title">Device updates · lab accept</h3>
        <p className="muted" data-testid="continuity-cut16-lab-lede">
          Paste offer JSON + code · Soft L3 invent not claimed · liveDeltaSyncClaimable=false · ≠ Continuity Pass.
          Product create/list lives under Devices.
        </p>
        <label data-testid="continuity-cut16-offer-label">
          Paste device delta offer JSON
          <textarea
            data-testid="continuity-cut16-offer-json"
            value={deltaOfferJson}
            disabled={busy || !props.ports.acceptDeviceDeltaOffer}
            onChange={(event) => setDeltaOfferJson(event.target.value)}
            rows={3}
          />
        </label>
        <label data-testid="continuity-cut16-code-label">
          Transfer code
          <input
            type="text"
            data-testid="continuity-cut16-code"
            value={deltaCode}
            disabled={busy || !props.ports.acceptDeviceDeltaOffer}
            onChange={(event) => setDeltaCode(event.target.value)}
          />
        </label>
        <Button
          type="button"
          variant="outline"
          disabled={busy || !props.ports.acceptDeviceDeltaOffer}
          data-testid="continuity-cut16-accept"
          onClick={onAcceptDeviceDelta}
        >
          Accept device update
        </Button>
      </div>
      <div className="continuity-m6" data-testid="continuity-m6-backfill">

        <h3 data-testid="continuity-m6-title">Home backfill (M6)</h3>
        <p className="continuity-door-sub" data-testid="continuity-m6-sub">
          Pull opaque envelopes from private home — plaintext rows dropped · ≠ Continuity Pass · ≠ Soft L3 invent.
        </p>
        <button
          type="button"
          disabled={busy}
          data-testid="continuity-m6-backfill-run"
          onClick={() => void onBackfillHome()}
        >
          Backfill from private home
        </button>

        <button
          type="button"
          disabled={busy}
          data-testid="continuity-m6-report-refresh"
          onClick={refreshBackfillReport}
        >
          Refresh backfill report
        </button>

        {backfillReport ? (
          <><p className="continuity-m6-report" data-testid="continuity-m6-report">
            Last: conv={backfillReport.conversationCount}
            {" · "}env={backfillReport.envelopeCount}
            {" · "}droppedPlain={backfillReport.droppedPlaintextCount}
            {" · "}cursor={backfillReport.cursorUnixMs}
            {" · "}{backfillReport.honestyNote}
          </p>
          
          </>
          
        ) : (
          <>
          <p className="muted" data-testid="continuity-m6-empty">No M6 backfill report yet</p>
          </>
        )}
      </div>
      <div className="continuity-peer-grant" data-testid="continuity-peer-grant">

        <h3 data-testid="continuity-peer-grant-title">Peer history grants</h3>
        <p className="continuity-door-sub" data-testid="continuity-peer-grant-sub">
          Ingredient 5 NARROW — opaque history residue to a peer pubkey · ≠ Soft L3 invent · ≠ Continuity Pass.
        </p>
        <p className="muted" data-testid="continuity-peer-grant-product-honesty">
          {peerPairingHonesty.peerGrant}
        </p>
        <div
          className="continuity-peer-grant-lab"
          data-testid="continuity-peer-grant-lab"
          data-lab-soak-panel="true"
        >
          <label data-testid="continuity-peer-grant-recipient-label">
            Recipient public key
            <input
              type="text"
              data-testid="continuity-peer-grant-recipient"
              value={grantRecipient}
              disabled={busy}
              onChange={(event) => setGrantRecipient(event.target.value)}
              placeholder="peer pubkey hex"
            />
            <span className="sr-only" data-testid="continuity-peer-grant-recipient-placeholder">peer pubkey hex</span>
            </label>
          <button
            type="button"
            disabled={busy}
            data-testid="continuity-peer-grant-create"
            onClick={onCreatePeerGrant}
          >
            Create peer history grant
          </button>

          {lastGrantOfferJson && lastGrantCode ? (
            <div data-testid="continuity-peer-grant-out">

              <p>Grant code: <strong data-testid="continuity-peer-grant-code-out">{lastGrantCode}</strong></p>

              <textarea
                readOnly
                rows={5}
                value={lastGrantOfferJson}
                data-testid="continuity-peer-grant-json-out"
              />

            </div>
          ) : null}
          <label data-testid="continuity-peer-grant-json-label">
            Paste peer grant JSON
            <textarea
              rows={4}
              data-testid="continuity-peer-grant-json-in"
              value={grantOfferJson}
              disabled={busy}
              onChange={(event) => setGrantOfferJson(event.target.value)}
            />
          </label>
          <label data-testid="continuity-peer-grant-code-in-label">
            Grant code
            <input
              type="text"
              inputMode="numeric"
              data-testid="continuity-peer-grant-code-in"
              value={grantCode}
              disabled={busy}
              onChange={(event) => setGrantCode(event.target.value)}
            />
          </label>
          <button
            type="button"
            disabled={busy}
            data-testid="continuity-peer-grant-accept"
            onClick={onAcceptPeerGrant}
          >
            Accept peer history grant
          </button>

          <button
            type="button"
            disabled={busy}
            data-testid="continuity-peer-grant-refresh"
            onClick={refreshPeerGrants}
          >
            Refresh peer grants
          </button>

          <p className="muted" data-testid="continuity-peer-grant-list-count">
            Peer grants: {peerGrants.length} {" · local registry · live multi-device sync invent not claimed · peer grant invent not claimed"}
          </p>

          <ul data-testid="continuity-peer-grant-list">

            {peerGrants.length === 0 ? (
              <>
                <li className="muted" data-testid="continuity-peer-grants-empty">No peer grants recorded</li>
                </>
            ) : (
              peerGrants.map((grant) => (
                <li key={`${grant.direction}-${grant.grantId}`}>
                  <span data-testid="continuity-peer-grant-row">
                  {grant.direction} · {grant.status} · {grant.grantId.slice(0, 8)} · {grant.honestyNote}
                </span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
        </div>
      ) : null}

      {status ? (
        <div className="continuity-actions">
          <p className="continuity-status" data-testid="continuity-status">{status}</p>

        </div>
      ) : null}
    </section>
  );
}
