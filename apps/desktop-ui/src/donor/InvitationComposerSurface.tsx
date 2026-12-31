/**
 * Product Faces Wave 1 — invitation composer chrome (pre-V2 cue).
 * Props only · ≠ Soft L3 invent · ≠ features-path import · ≠ delivery Pass invent.
 */

import type { ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  PRODUCT_FACES_WAVE1_STAMP,
  shortFingerprint,
} from "../product-faces-wave1";

export type InvitationComposerSurfaceProps = Readonly<{
  open: boolean;
  busy: boolean;
  recipientName: string;
  recipientPubkey: string;
  resolvedVia?: string;
  intro: string;
  onIntroChange: (value: string) => void;
  howTheyKnowYou: string;
  onHowTheyKnowYouChange: (value: string) => void;
  sharedPhrase: string;
  onSharedPhraseChange: (value: string) => void;
  maxIntroLength?: number;
  onClose: () => void;
  onSubmit: () => void;
  footer?: ReactNode;
}>;

export function InvitationComposerSurface(props: InvitationComposerSurfaceProps) {
  if (!props.open) {
    return null;
  }

  const max = props.maxIntroLength ?? 280;
  const introCount = props.intro.length;

  return (
    <div
      className="invitation-composer-overlay invitation-composer-overlay--pb8v1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="invitation-composer-title"
      data-testid="invitation-composer"
      data-product-faces={PRODUCT_FACES_WAVE1_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
      onClick={props.onClose}
    >
      <div
        className="invitation-composer-panel invitation-composer-panel--pb8v1 rounded-[24px] border border-border/60 bg-card/90 shadow-2xl backdrop-blur-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="invitation-composer-header">
          <p className="invitation-composer-eyebrow">Invitation composer</p>
          <div className="invitation-composer-header-row">
            <div>
              <h3 id="invitation-composer-title" data-testid="invitation-composer-title">
                Invite {props.recipientName}
              </h3>
              <p className="muted" data-testid="invitation-composer-lede">
                Write a message that explains who you are and why you are reaching out.
                The recipient will see this before deciding whether to connect.
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              data-testid="invitation-composer-close"
              onClick={props.onClose}
            >
              ✕
            </Button>
          </div>
        </header>

        <section
          className="invitation-composer-fingerprint"
          data-testid="invitation-composer-fingerprint"
        >
          <p className="invitation-composer-verify-label">
            Verify identity fingerprint
          </p>
          <p className="muted" data-testid="invitation-composer-verify-honesty">
            Display names can be faked — confirm the fingerprint below matches who you expect.
          </p>
          <div className="invitation-composer-fingerprint-grid">
            <div>
              <span className="muted">Pubkey fingerprint</span>
              <code data-testid="invitation-composer-pubkey">
                {shortFingerprint(props.recipientPubkey)}
              </code>
            </div>
            <div>
              <span className="muted">Resolved via</span>
              <code data-testid="invitation-composer-resolved-via">
                {props.resolvedVia ?? "Manual entry"}
              </code>
            </div>
          </div>
          <p
            className="invitation-composer-protect"
            data-testid="invitation-composer-protect"
          >
            Protect your identity. Obscur will never ask for your passphrase or private key
            in chat, email, or support messages.
          </p>
        </section>

        <div className="invitation-composer-fields">
          <div className="invitation-composer-field">
            <Label htmlFor="invitation-composer-intro">Why you are reaching out</Label>
            <textarea
              id="invitation-composer-intro"
              data-testid="invitation-composer-intro"
              value={props.intro}
              maxLength={max}
              disabled={props.busy}
              rows={3}
              onChange={(event) => props.onIntroChange(event.target.value)}
            />
            <span className="muted invitation-composer-count" data-testid="invitation-composer-count">
              {introCount}/{max}
            </span>
          </div>
          <div className="invitation-composer-field">
            <Label htmlFor="invitation-composer-how">How they know you</Label>
            <Input
              id="invitation-composer-how"
              data-testid="invitation-composer-how"
              value={props.howTheyKnowYou}
              disabled={props.busy}
              placeholder="Teammate, meetup, shared project…"
              onChange={(event) => props.onHowTheyKnowYouChange(event.target.value)}
            />
          </div>
          <details
            className="invitation-composer-optional"
            data-testid="invitation-composer-optional-phrase"
          >
            <summary className="muted invitation-composer-optional-summary">
              Optional shared phrase
            </summary>
            <div className="invitation-composer-field invitation-composer-field--demoted">
              <Label htmlFor="invitation-composer-phrase">Shared phrase or code</Label>
              <Input
                id="invitation-composer-phrase"
                data-testid="invitation-composer-phrase"
                value={props.sharedPhrase}
                disabled={props.busy}
                placeholder="Optional — only if you already share one"
                onChange={(event) => props.onSharedPhraseChange(event.target.value)}
              />
            </div>
          </details>
          <p className="muted" data-testid="invitation-composer-delivery-honesty">
            After send: Invitation sent · waiting for Accept — or Saved on this device only.
            Delivery Pass not claimed.
          </p>
        </div>

        <footer className="invitation-composer-actions">
          <Button
            type="button"
            variant="outline"
            data-testid="invitation-composer-cancel"
            disabled={props.busy}
            onClick={props.onClose}
          >
            Cancel
          </Button>
          <Button
            type="button"
            data-testid="invitation-composer-submit"
            disabled={props.busy || props.recipientPubkey.trim().length < 8}
            onClick={props.onSubmit}
          >
            {props.busy ? "Sending…" : "Send invitation"}
          </Button>
        </footer>
        {props.footer}
      </div>
    </div>
  );
}
