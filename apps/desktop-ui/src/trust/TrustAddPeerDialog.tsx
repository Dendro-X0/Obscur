/**
 * HFR17 / napwa / nps1 — Add peer face · unified paste Wave A.
 * layout=stage → Network product page · layout=dialog → legacy modal.
 * Keeps soak testids · ≠ Soft L3 invent · ≠ legacy shell dump.
 */

import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { HUMAN_FIRST_HFR17_STAMP } from "../human-first-remaster-hfr17";
import { NETWORK_PRODUCT_STAGES_STAMP } from "../network-product-stages";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  NETWORK_ADD_PEER_WAVE_A_STAMP,
  addPeerHonestyCopy,
  addPeerPathChipLabel,
  classifyAddPeerInput,
} from "./classify-add-peer-input";
import { QR_SCAN_WAVE_D_STAMP } from "./qr-scan-wave-d";
import { TrustAddQrScanPanel } from "./TrustAddQrScanPanel";

export type TrustAddPeerDialogProps = Readonly<{
  open: boolean;
  busy: boolean;
  /** Unified paste (sealed · hex · deferred tokens). */
  addPaste: string;
  canIngestInvite: boolean;
  onAddPasteChange: (value: string) => void;
  onClose: () => void;
  onAddTrusted: (event: FormEvent) => void;
  onSendInvite: () => void;
  onIngestInvite: (event: FormEvent) => void;
  onScanStatus?: (message: string) => void;
  /** nps1 — stage fills Network page; dialog keeps modal chrome. */
  layout?: "dialog" | "stage";
  footer?: ReactNode;
  /** @deprecated Wave A — kept for transitional callers; ignored when addPaste provided. */
  peerPubkey?: string;
  invitePaste?: string;
  onPeerPubkeyChange?: (value: string) => void;
  onInvitePasteChange?: (value: string) => void;
}>;

export function TrustAddPeerDialog(props: TrustAddPeerDialogProps) {
  const layout = props.layout ?? "dialog";
  const isStage = layout === "stage";
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const classified = useMemo(
    () => classifyAddPeerInput(props.addPaste),
    [props.addPaste],
  );
  const honesty = addPeerHonestyCopy(classified);
  const pathLabel = addPeerPathChipLabel(classified);
  const canHexActions = classified.kind === "hex";
  const canIngest = (
    props.canIngestInvite
    && (classified.kind === "sealed" || classified.kind === "lifecycle")
  );

  useEffect(() => {
    if (!props.open) {
      setAdvancedOpen(false);
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        props.onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    const input = document.getElementById("trust-add-paste");
    if (input instanceof HTMLElement) {
      input.focus();
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [props.open, props.onClose]);

  if (!props.open) {
    return null;
  }

  const onPrimarySubmit = (event: FormEvent) => {
    if (canIngest) {
      props.onIngestInvite(event);
      return;
    }
    if (canHexActions) {
      event.preventDefault();
      props.onSendInvite();
      return;
    }
    event.preventDefault();
  };

  const body = (
    <>
      <header className="trust-add-peer-dialog-header">
        <div>
          <h3 id="trust-add-peer-title" data-testid="trust-add-peer-title">
            Add contact
          </h3>
          <p className="muted" data-testid="trust-add-peer-lede">
            Scan a Share Me QR, or paste a sealed invite / durable code. Strangers stay pending until they accept.
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="trust-add-peer-close"
          onClick={props.onClose}
        >
          {isStage ? "Back" : "Close"}
        </Button>
      </header>

      <form className="trust-add-peer-form" onSubmit={onPrimarySubmit}>
        <div className="trust-add-peer-field">
          <Label htmlFor="trust-add-paste" data-testid="trust-add-paste-label">
            Paste invite or key
          </Label>
          <Input
            id="trust-add-paste"
            data-testid="trust-add-paste"
            value={props.addPaste}
            onChange={(event) => props.onAddPasteChange(event.target.value)}
            placeholder="Scan QR, sealed invite, OB2/OB3, or hex…"
            disabled={props.busy}
            spellCheck={false}
            autoComplete="off"
          />
          <TrustAddQrScanPanel
            busy={props.busy}
            onScanned={(payload) => props.onAddPasteChange(payload)}
            onStatus={props.onScanStatus}
          />
          <input
            type="hidden"
            data-testid="trust-peer-pubkey"
            id="trust-peer-pubkey"
            value={classified.peerPubkey ?? ""}
            readOnly
          />
          <input
            type="hidden"
            data-testid="trust-invite-paste"
            id="trust-invite-paste"
            value={
              classified.kind === "sealed" || classified.kind === "lifecycle"
                ? props.addPaste.trim()
                : ""
            }
            readOnly
          />
          <span className="sr-only" data-testid="trust-peer-pubkey-placeholder">
            64-char hex pubkey
          </span>
          <span className="sr-only" data-testid="trust-invite-paste-placeholder">
            obscur.trust.invite.v1:…
          </span>
          <div
            className="trust-add-path-chip"
            data-testid="trust-add-path-chip"
            data-path={classified.pathChip}
          >
            {pathLabel}
          </div>
          {honesty ? (
            <p className="muted trust-add-honesty" data-testid="trust-add-honesty">
              {honesty}
            </p>
          ) : null}
        </div>

        <div className="trust-add-peer-actions">
          {canIngest ? (
            <Button
              type="submit"
              data-testid="trust-ingest-invite"
              disabled={props.busy}
            >
              {props.busy ? "Working…" : "Ingest invite"}
            </Button>
          ) : null}
          {canHexActions ? (
            <>
              <Button
                type="submit"
                data-testid="trust-send-invite"
                disabled={props.busy}
              >
                Send invite
              </Button>
              <Button
                type="button"
                variant="outline"
                data-testid="trust-add-trusted"
                disabled={props.busy}
                onClick={(event) => {
                  event.preventDefault();
                  props.onAddTrusted(event as unknown as FormEvent);
                }}
              >
                {props.busy ? "Saving…" : "Add as trusted"}
              </Button>
            </>
          ) : null}
          {!canIngest && !canHexActions ? (
            <Button type="submit" disabled>
              Paste a sealed invite or hex key
            </Button>
          ) : null}
        </div>
      </form>

      <div className="trust-add-advanced">
        <button
          type="button"
          className="trust-add-advanced-toggle"
          data-testid="trust-add-advanced-toggle"
          aria-expanded={advancedOpen}
          onClick={() => setAdvancedOpen((open) => !open)}
        >
          {advancedOpen ? "Hide advanced" : "Advanced · hex key"}
        </button>
        {advancedOpen ? (
          <p className="muted trust-add-advanced-note" data-testid="trust-add-advanced-note">
            Power users can paste a 64-char hex pubkey above. Prefer Send invite for strangers;
            Add as trusted only when you already verified the key out of band.
          </p>
        ) : null}
      </div>

      {props.footer}
    </>
  );

  if (isStage) {
    return (
      <section
        className={`network-product-stage trust-add-peer-stage trust-add-peer-stage--${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-testid="trust-add-peer-dialog"
        data-layout="stage"
        data-obscur-visual={`${HUMAN_FIRST_HFR17_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        data-network-add={NETWORK_ADD_PEER_WAVE_A_STAMP}
        data-qr-scan={QR_SCAN_WAVE_D_STAMP}
        data-network-stages={NETWORK_PRODUCT_STAGES_STAMP}
        aria-labelledby="trust-add-peer-title"
      >
        <div
          className={`network-product-stage-panel trust-add-peer-dialog-panel trust-add-peer-dialog-panel--${PRE_BETA8_VISUAL_PORT_STAMP}`}
          data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        >
          {body}
        </div>
      </section>
    );
  }

  return (
    <div
      className={`trust-add-peer-dialog trust-add-peer-dialog--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="trust-add-peer-title"
      data-testid="trust-add-peer-dialog"
      data-layout="dialog"
      data-obscur-visual={`${HUMAN_FIRST_HFR17_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-network-add={NETWORK_ADD_PEER_WAVE_A_STAMP}
      data-qr-scan={QR_SCAN_WAVE_D_STAMP}
      onClick={props.onClose}
    >
      <div
        className={`trust-add-peer-dialog-panel trust-add-peer-dialog-panel--${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        onClick={(event) => event.stopPropagation()}
      >
        {body}
      </div>
    </div>
  );
}
