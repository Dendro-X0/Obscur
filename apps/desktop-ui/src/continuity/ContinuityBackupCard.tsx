/**
 * HFR20 / Phase N2 — guided Continuity backup card (export / import).
 * User moves sealed state · live-delta / remote sync not offered · ≠ Continuity Pass invent.
 */

import type { ReactNode, Ref } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { HUMAN_FIRST_HFR20_STAMP } from "../human-first-remaster-hfr20";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ContinuityBackupCardProps = Readonly<{
  busy: boolean;
  continuityPassphrase: string;
  devicePassphrase: string;
  passphraseRef?: Ref<HTMLInputElement>;
  onContinuityPassphraseChange: (value: string) => void;
  onDevicePassphraseChange: (value: string) => void;
  onExport: () => void;
  onImport: () => void;
  secondaryActions?: ReactNode;
  offerOut?: ReactNode;
  /** SFI5 — shorter secret labels on stranger face. */
  compactSecrets?: boolean;
}>;

export function ContinuityBackupCard(props: ContinuityBackupCardProps) {
  return (
    <section
      className={cn(
        "continuity-backup-card continuity-backup-card--pb8v1",
        "rounded-[24px] border border-border/55 bg-card/55 p-4 backdrop-blur-xl",
      )}
      data-testid="continuity-backup-card"
      data-obscur-visual={`${HUMAN_FIRST_HFR20_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <header className="continuity-backup-card-header">
        <h3 data-testid="continuity-backup-title">Backup this profile</h3>
        <p className="muted" data-testid="continuity-backup-lede">
          You move the sealed snapshot — export to your storage, then import on the next device.
          Unlock alone does not restore a wiped PC. Live cloud sync is not offered.
          Optional crowdfunded E2EE replica later is opt-in only — free public DC is not product core.
        </p>
        <p
          className="sr-only"
          data-testid="community-e2ee-replica-honesty"
          data-community-e2ee-replica-core="false"
          data-plaintext-inbox="false"
        >
          Phase N5 · crowdfunded opt-in E2EE relay/replica · ciphertext/opaque · never plaintext inbox ·
          free DC ≠ core · claimable false
        </p>
      </header>

      <div className="continuity-secrets">
        <label data-testid="continuity-passphrase-label">
          Continuity passphrase
          <input
            ref={props.passphraseRef}
            type="password"
            autoComplete="new-password"
            data-testid="continuity-passphrase"
            value={props.continuityPassphrase}
            disabled={props.busy}
            onChange={(event) => props.onContinuityPassphraseChange(event.target.value)}
          />
        </label>
        <label data-testid="continuity-device-password-label">
          {props.compactSecrets === true
            ? "Device password (optional)"
            : "Device password (export unwrap; optional if same)"}
          <input
            type="password"
            autoComplete="current-password"
            data-testid="continuity-device-passphrase"
            value={props.devicePassphrase}
            disabled={props.busy}
            onChange={(event) => props.onDevicePassphraseChange(event.target.value)}
          />
        </label>
      </div>

      <div className="continuity-actions continuity-backup-primary">
        <Button
          type="button"
          disabled={props.busy}
          data-testid="continuity-export"
          onClick={props.onExport}
        >
          Export sealed snapshot
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={props.busy}
          data-testid="continuity-import"
          onClick={props.onImport}
        >
          Import sealed snapshot
        </Button>
      </div>

      {props.secondaryActions ? (
        <div className="continuity-actions continuity-backup-secondary">
          {props.secondaryActions}
        </div>
      ) : null}

      {props.offerOut}
    </section>
  );
}
