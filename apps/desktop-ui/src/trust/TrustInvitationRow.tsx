/**
 * Wave C — pending invitation consent row.
 * Accept / Block / Ignore first-class · fingerprint cue · ≠ Soft L3 invent.
 */

import { Button } from "@dweb/ui-kit/button";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { resolvePeerDisplayLabel, shortPeerLabel, type TrustEdgeRow } from "./ports";
import {
  INVITATIONS_INBOX_WAVE_C_STAMP,
  formatPubkeyFingerprint,
  formatPubkeyFingerprintCue,
} from "./invitations-inbox-wave-c";

export type TrustInvitationRowProps = Readonly<{
  row: TrustEdgeRow;
  busy?: boolean;
  onAccept: () => void;
  onBlock: () => void;
  onIgnore: () => void;
  onCopyFingerprint?: () => void;
  onOpenProfile?: () => void;
}>;

export function TrustInvitationRow(props: TrustInvitationRowProps) {
  const peer = props.row.peerPubkey;
  const label = resolvePeerDisplayLabel(peer, props.row.displayLabel);
  const cue = formatPubkeyFingerprintCue(peer);
  const fullFingerprint = formatPubkeyFingerprint(peer);
  const busy = props.busy === true;

  return (
    <li
      className={`trust-invitation-row trust-invitation-row--${PRE_BETA8_VISUAL_PORT_STAMP} list-none`}
      data-testid={`trust-invitation-${peer}`}
      data-peer-pubkey={peer}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
      data-invitations-inbox={INVITATIONS_INBOX_WAVE_C_STAMP}
      data-state="pending"
    >
      <div className="trust-invitation-main">
        <div className="trust-invitation-copy">
          <div className="trust-invitation-title-row">
            <strong
              className="trust-invitation-label"
              data-testid={`trust-invitation-label-${peer}`}
            >
              {label}
            </strong>
            <span
              className="trust-invitation-pill"
              data-testid="trust-invitation-state"
            >
              Pending
            </span>
          </div>
          <p className="muted trust-invitation-hint" data-testid="trust-invitation-hint">
            Wants to connect · verify fingerprint if you met offline
          </p>
          <button
            type="button"
            className="trust-invitation-fingerprint"
            data-testid={`trust-invitation-fingerprint-${peer}`}
            title={fullFingerprint}
            disabled={busy}
            onClick={props.onCopyFingerprint}
          >
            <span className="trust-invitation-fingerprint-label">Fingerprint</span>
            <code data-testid={`trust-invitation-fingerprint-cue-${peer}`}>{cue}</code>
          </button>
          <span className="sr-only" data-testid={`trust-invitation-short-${peer}`}>
            {shortPeerLabel(peer)}
          </span>
        </div>

        <div className="trust-invitation-actions" data-testid={`trust-invitation-actions-${peer}`}>
          <Button
            type="button"
            size="sm"
            data-testid={`trust-accept-${peer}`}
            disabled={busy}
            onClick={props.onAccept}
          >
            Accept
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid={`trust-block-invite-${peer}`}
            disabled={busy}
            onClick={props.onBlock}
          >
            Block
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            data-testid={`trust-ignore-invite-${peer}`}
            disabled={busy}
            onClick={props.onIgnore}
          >
            Ignore
          </Button>
          {props.onOpenProfile ? (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              data-testid={`trust-invitation-profile-${peer}`}
              disabled={busy}
              onClick={props.onOpenProfile}
            >
              Profile
            </Button>
          ) : null}
        </div>
      </div>
    </li>
  );
}
