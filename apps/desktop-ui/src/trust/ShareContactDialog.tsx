/**
 * Wave B — Share Me dual-lane dialog (In person QR + Send online).
 * ≠ Soft L3 invent · ≠ discovery directory Pass · ≠ vanity hero.
 */

import { useEffect, useMemo, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import QRCode from "qrcode";
import { shortPeerLabel } from "./ports";
import { NETWORK_PRODUCT_STAGES_STAMP } from "../network-product-stages";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { encodeFriendCodeV3, QR_SCAN_WAVE_D_STAMP } from "./qr-scan-wave-d";
import {
  SHARE_CONTACT_WAVE_B_STAMP,
  buildContactCardDeepLink,
  buildShareContactCard,
  encodeContactCard,
  encodeFriendCodeV2,
} from "./share-contact-wave-b";

export type ShareContactDialogProps = Readonly<{
  open: boolean;
  selfPubkey: string;
  relays?: ReadonlyArray<string>;
  label?: string;
  avatarUrl?: string;
  onClose: () => void;
  onCopied?: (message: string) => void;
  /** nps1 — stage fills Network page; dialog keeps modal chrome. */
  layout?: "dialog" | "stage";
}>;

const copyText = async (value: string): Promise<boolean> => {
  const text = value.trim();
  if (!text) {
    return false;
  }
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through
  }
  return false;
};

export function ShareContactDialog(props: ShareContactDialogProps) {
  const layout = props.layout ?? "dialog";
  const isStage = layout === "stage";
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [pairingOpen, setPairingOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [qrError, setQrError] = useState<string | null>(null);

  const pubkey = props.selfPubkey.trim().toLowerCase();
  const payloads = useMemo(() => {
    if (pubkey.length < 8) {
      return null;
    }
    const card = buildShareContactCard({
      pubkey,
      relays: props.relays,
      label: props.label,
      avatarUrl: props.avatarUrl,
    });
    return {
      card,
      cardToken: encodeContactCard(card),
      deepLink: buildContactCardDeepLink(card),
      ob2: encodeFriendCodeV2({ pubkey, relays: props.relays }),
      ob3: encodeFriendCodeV3({ pubkey, relays: props.relays }),
    };
  }, [pubkey, props.label, props.avatarUrl, props.relays]);

  useEffect(() => {
    if (!props.open) {
      setAdvancedOpen(false);
      setPairingOpen(false);
      setQrDataUrl(null);
      setQrError(null);
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        props.onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [props.open, props.onClose]);

  useEffect(() => {
    if (!props.open || !payloads) {
      return;
    }
    let cancelled = false;
    setQrError(null);
    void QRCode.toDataURL(payloads.deepLink, {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 220,
      color: { dark: "#0f172a", light: "#00000000" },
    }).then((url) => {
      if (!cancelled) {
        setQrDataUrl(url);
      }
    }).catch(() => {
      if (!cancelled) {
        setQrDataUrl(null);
        setQrError("QR unavailable on this device");
      }
    });
    return () => {
      cancelled = true;
    };
  }, [payloads, props.open]);

  if (!props.open) {
    return null;
  }

  const onCopy = (value: string, label: string) => {
    void (async () => {
      const ok = await copyText(value);
      props.onCopied?.(ok ? `Copied ${label}` : "Copy unavailable");
    })();
  };

  const panelClass = isStage
    ? `network-product-stage-panel trust-share-contact-dialog-panel trust-share-contact-dialog-panel--${PRE_BETA8_VISUAL_PORT_STAMP}`
    : `trust-share-contact-dialog-panel trust-share-contact-dialog-panel--${PRE_BETA8_VISUAL_PORT_STAMP}`;

  const panel = (
      <div
        className={panelClass}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        onClick={isStage ? undefined : (event) => event.stopPropagation()}
      >
        <header className="trust-share-contact-dialog-header">
          <div>
            <p className="trust-share-eyebrow" data-testid="trust-share-eyebrow">
              Share contact
            </p>
            <h3 id="trust-share-contact-title" data-testid="trust-share-contact-title">
              Add you on purpose
            </h3>
            <p className="muted" data-testid="trust-share-contact-lede">
              Scan in person, or send a durable link online. Selective add — not a public directory.
            </p>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="trust-share-contact-close"
            onClick={props.onClose}
          >
            {isStage ? "Back" : "Close"}
          </Button>
        </header>

        {!payloads ? (
          <p className="muted" data-testid="trust-share-missing-self">
            Unlock this device first — Share Me needs your pubkey.
          </p>
        ) : (
          <>
            <div className="trust-share-lanes" data-testid="trust-share-lanes">
              <section
                className="trust-share-lane trust-share-lane--person"
                data-testid="trust-share-lane-person"
              >
                <h4 data-testid="trust-share-lane-person-title">In person</h4>
                <p className="muted trust-share-lane-hint">
                  Show this QR. It encodes a contact card — not a vanity invite.
                </p>
                <div className="trust-share-qr" data-testid="trust-share-qr">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt="Contact card QR"
                      data-testid="trust-share-qr-image"
                      width={220}
                      height={220}
                    />
                  ) : (
                    <p className="muted" data-testid="trust-share-qr-fallback">
                      {qrError ?? "Preparing QR…"}
                    </p>
                  )}
                </div>
              </section>

              <section
                className="trust-share-lane trust-share-lane--remote"
                data-testid="trust-share-lane-remote"
              >
                <h4 data-testid="trust-share-lane-remote-title">Send online</h4>
                <p className="muted trust-share-lane-hint">
                  Works without searching the network.
                </p>
                <div className="trust-share-remote-actions">
                  <Button
                    type="button"
                    size="sm"
                    data-testid="trust-share-copy-link"
                    onClick={() => onCopy(payloads.deepLink, "contact link")}
                  >
                    Copy link
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="trust-share-copy-ob2"
                    onClick={() => onCopy(payloads.ob2, "OB2")}
                  >
                    Copy OB2
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    data-testid="trust-share-copy-card"
                    onClick={() => onCopy(payloads.cardToken, "contact card")}
                  >
                    Copy card
                  </Button>
                </div>
                <code className="trust-share-ob2-preview" data-testid="trust-share-ob2-preview">
                  {payloads.ob2}
                </code>
                <div className="trust-share-pairing">
                  <button
                    type="button"
                    className="trust-share-advanced-toggle"
                    data-testid="trust-share-pairing-toggle"
                    aria-expanded={pairingOpen}
                    onClick={() => setPairingOpen((value) => !value)}
                  >
                    {pairingOpen ? "Hide pairing code" : "Show pairing code (OB3)"}
                  </button>
                  {pairingOpen ? (
                    <div className="trust-share-pairing-body" data-testid="trust-share-pairing-body">
                      <p className="muted trust-share-lane-hint">
                        Short-lived in-person code · expires soon · prefer QR when possible
                      </p>
                      <code data-testid="trust-share-ob3-preview">{payloads.ob3}</code>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="trust-share-copy-ob3"
                        onClick={() => onCopy(payloads.ob3, "OB3")}
                      >
                        Copy OB3
                      </Button>
                    </div>
                  ) : null}
                </div>
              </section>
            </div>

            <div className="trust-share-advanced">
              <button
                type="button"
                className="trust-share-advanced-toggle"
                data-testid="trust-share-advanced-toggle"
                aria-expanded={advancedOpen}
                onClick={() => setAdvancedOpen((value) => !value)}
              >
                {advancedOpen ? "Hide advanced" : "Advanced · hex key"}
              </button>
              {advancedOpen ? (
                <div className="trust-share-advanced-body" data-testid="trust-share-advanced-body">
                  <p className="muted">
                    Raw hex for power users. Prefer QR or OB2 when sharing with people.
                  </p>
                  <code data-testid="trust-share-hex-preview">{pubkey}</code>
                  <div className="trust-share-remote-actions">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="trust-share-copy-hex"
                      onClick={() => onCopy(pubkey, "hex key")}
                    >
                      Copy hex
                    </Button>
                    <span className="muted" data-testid="trust-share-self-label">
                      {shortPeerLabel(pubkey)}
                    </span>
                  </div>
                  <p className="muted trust-share-honesty" data-testid="trust-share-honesty">
                    Soft L3 invent not claimed · discovery directory Pass not claimed · vanity demoted
                  </p>
                </div>
              ) : null}
            </div>
          </>
        )}
      </div>
  );

  if (isStage) {
    return (
      <section
        className={`network-product-stage trust-share-contact-stage trust-share-contact-stage--${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-testid="trust-share-contact-dialog"
        data-layout="stage"
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
        data-share-contact={SHARE_CONTACT_WAVE_B_STAMP}
        data-qr-scan={QR_SCAN_WAVE_D_STAMP}
        data-network-stages={NETWORK_PRODUCT_STAGES_STAMP}
        aria-labelledby="trust-share-contact-title"
      >
        {panel}
      </section>
    );
  }

  return (
    <div
      className={`trust-share-contact-dialog trust-share-contact-dialog--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="trust-share-contact-title"
      data-testid="trust-share-contact-dialog"
      data-layout="dialog"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
      data-share-contact={SHARE_CONTACT_WAVE_B_STAMP}
      data-qr-scan={QR_SCAN_WAVE_D_STAMP}
      onClick={props.onClose}
    >
      {panel}
    </div>
  );
}
