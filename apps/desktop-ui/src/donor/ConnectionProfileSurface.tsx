/**
 * Connection Profile surface — donor layout from legacy PWA network-profile-view.
 * Stacked cards · hero · public identity · status · trust chrome · management.
 * ≠ invent contacts / Soft L3 Pass / presence Pass / remote avatar invent.
 */

import type { ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import {
  NATIVE_FACES_WAVE2_STAMP,
  type ConnectionProfileCrmState,
} from "../native-faces-wave2";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { shortFingerprint } from "../product-faces-wave1";

export type ConnectionProfileSurfaceProps = Readonly<{
  open: boolean;
  busy: boolean;
  displayName: string;
  peerPubkey: string;
  crmState: ConnectionProfileCrmState;
  statusTitle: string;
  statusBody: string;
  onClose: () => void;
  onCopyPubkey: () => void;
  /** Optional share/link copy (donor Copy Link). */
  onCopyLink?: () => void;
  layout?: "overlay" | "stage";
  primaryAction?: ReactNode;
  secondaryActions?: ReactNode;
  managementActions?: ReactNode;
  footer?: ReactNode;
  /** Optional slot above CTAs (durable-share paste · Add contact resolve). */
  heroExtra?: ReactNode;
  identityMode?: "pubkey" | "friend-code";
  handleText?: string;
  /** Real bio/about only — never invent for vanity. */
  aboutText?: string | null;
  /** Real avatar URL only — never invent for vanity. */
  avatarUrl?: string | null;
  /**
   * Device-local Trust & Safety chrome (donor visual).
   * Soft L3 invent not claimed · Pass invent false.
   */
  trustSafety?: ReactNode;
}>;

const crmStateLabel = (state: ConnectionProfileCrmState): string => {
  switch (state) {
    case "trusted":
      return "Trusted connection";
    case "pending":
      return "Pending";
    case "muted":
      return "Muted";
    case "blocked":
      return "Blocked";
    default:
      return "Not connected";
  }
};

const statePillClass = (state: ConnectionProfileCrmState): string => {
  switch (state) {
    case "trusted":
      return "connection-profile-state-pill--trusted";
    case "pending":
      return "connection-profile-state-pill--pending";
    case "muted":
      return "connection-profile-state-pill--muted";
    case "blocked":
      return "connection-profile-state-pill--blocked";
    default:
      return "connection-profile-state-pill--stranger";
  }
};

const formatHandle = (
  identityMode: "pubkey" | "friend-code",
  displayName: string,
  peerPubkey: string,
  handleText?: string,
): string => {
  const explicit = (handleText ?? "").trim();
  if (identityMode === "friend-code") {
    return explicit || displayName;
  }
  if (explicit) {
    return explicit.startsWith("@") ? explicit : `@${explicit}`;
  }
  const name = displayName.trim();
  const looksHuman = name.length > 0
    && name.length <= 48
    && !/^[0-9a-f]{16,}$/i.test(name)
    && !name.toUpperCase().startsWith("OBSCUR-");
  if (looksHuman) {
    return `@${name}`;
  }
  return `@${shortFingerprint(peerPubkey || name)}`;
};

const truncateKeyPreview = (value: string): string => {
  const key = value.trim();
  if (key.length <= 24) {
    return key;
  }
  return `${key.slice(0, 8)} … ${key.slice(-8)}`;
};

const IconShield = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="connection-profile-icon-svg">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3l7 3v5c0 4.5-3 8.2-7 9.5C8 19.2 5 15.5 5 11V6l7-3z"
    />
  </svg>
);

const IconRadio = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="connection-profile-icon-svg">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 19v-2M8.5 14.5a5 5 0 0 1 7 0M6 11a8.5 8.5 0 0 1 12 0M4 7.5a12 12 0 0 1 16 0"
    />
  </svg>
);

const IconShare = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="connection-profile-icon-svg">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"
    />
  </svg>
);

const IconCheck = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="connection-profile-icon-svg connection-profile-icon-svg--sm">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 13l4 4L19 7"
    />
  </svg>
);

export function ConnectionProfileSurface(props: ConnectionProfileSurfaceProps) {
  if (!props.open) {
    return null;
  }

  const layout = props.layout ?? "overlay";
  const isStage = layout === "stage";
  const identityMode = props.identityMode ?? "pubkey";
  const isFriendCode = identityMode === "friend-code";
  const initial = isFriendCode
    ? (props.displayName.trim().slice(-2) || "??").toUpperCase()
    : (props.displayName.trim()[0] ?? "?").toUpperCase();
  const fingerprint = shortFingerprint(
    props.handleText?.trim() || props.peerPubkey || props.displayName,
  );
  const handle = formatHandle(
    identityMode,
    props.displayName,
    props.peerPubkey,
    props.handleText,
  );
  const about = (props.aboutText ?? "").trim();
  const avatarUrl = (props.avatarUrl ?? "").trim();
  const isStranger = props.crmState === "stranger";
  const isTrusted = props.crmState === "trusted" || props.crmState === "muted";
  const isBlocked = props.crmState === "blocked";
  const showStatus = props.statusTitle.trim().length > 0
    || props.statusBody.trim().length > 0;
  const showTrustSafety = Boolean(props.trustSafety) && !isFriendCode;

  const panel = (
    <div
      className={cn(
        "connection-profile-panel connection-profile--nfw2 connection-profile-panel--donor connection-profile-panel--pb8v1",
        isStage && "connection-profile-panel--stage",
      )}
      data-density="donor-seamless"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-contact-sheet="true"
      onClick={isStage ? undefined : (event) => event.stopPropagation()}
    >
      <header className="connection-profile-header">
        <div className="connection-profile-header-row">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="connection-profile-header-btn"
            data-testid="connection-profile-close"
            onClick={props.onClose}
          >
            {isStage ? "←" : "Close"}
          </Button>
          <h2 className="connection-profile-page-title" data-testid="connection-profile-page-title">
            Connection Profile
          </h2>
          {props.onCopyLink && !isFriendCode ? (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="connection-profile-header-btn"
              data-testid="connection-profile-share"
              disabled={props.busy}
              onClick={props.onCopyLink}
              aria-label="Copy link"
            >
              <IconShare />
            </Button>
          ) : (
            <span className="connection-profile-header-spacer" aria-hidden="true" />
          )}
        </div>
      </header>

      <div className="connection-profile-flow" data-testid="connection-profile-flow">
        {/* Hero — seamless CRM flow (L-SEAMLESS-CRM · hairline sections) */}
        <section
          className="connection-profile-card connection-profile-hero-card"
          data-testid="connection-profile-hero-card"
          aria-labelledby="connection-profile-title"
        >
          <div className="connection-profile-hero-inner">
            <div
              className="connection-profile-avatar"
              data-testid="connection-profile-avatar"
              data-crm-state={props.crmState}
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt=""
                  className="connection-profile-avatar-img"
                  data-testid="connection-profile-avatar-img"
                />
              ) : (
                <span className="connection-profile-avatar-initial" aria-hidden>
                  {initial}
                </span>
              )}
              {isTrusted ? (
                <span
                  className="connection-profile-avatar-badge connection-profile-avatar-badge--trusted"
                  data-testid="connection-profile-avatar-trusted"
                >
                  <IconCheck />
                </span>
              ) : null}
              {isBlocked ? (
                <span
                  className="connection-profile-avatar-badge connection-profile-avatar-badge--blocked"
                  data-testid="connection-profile-avatar-blocked"
                />
              ) : null}
            </div>

            <div className="connection-profile-hero-copy">
              <h3 id="connection-profile-title" data-testid="connection-profile-title">
                {props.displayName}
              </h3>
              <p className="connection-profile-handle" data-testid="connection-profile-handle">
                {handle}
              </p>
              {about ? (
                <p className="connection-profile-about" data-testid="connection-profile-about">
                  {about}
                </p>
              ) : null}
              <div className="connection-profile-pill-row">
                <span
                  className={cn(
                    "connection-profile-state-pill",
                    statePillClass(props.crmState),
                  )}
                  data-testid="connection-profile-state"
                  data-state={props.crmState}
                >
                  {isTrusted ? (
                    <span className="connection-profile-pill-icon" aria-hidden>
                      <IconShield />
                    </span>
                  ) : null}
                  {crmStateLabel(props.crmState)}
                </span>
                {isTrusted ? (
                  <>
                    <span
                      className="connection-profile-state-pill connection-profile-state-pill--public"
                      data-testid="connection-profile-this-device"
                    >
                      This device only
                    </span>
                    <span
                      className="connection-profile-state-pill connection-profile-state-pill--presence"
                      data-testid="connection-profile-presence"
                      data-presence-invent="false"
                    >
                      <span className="connection-profile-presence-dot" aria-hidden />
                      Offline
                    </span>
                  </>
                ) : null}
                {isFriendCode ? (
                  <span
                    className="connection-profile-state-pill connection-profile-state-pill--public"
                    data-testid="connection-profile-device-local"
                  >
                    Device-local
                  </span>
                ) : null}
                {isStranger && !isFriendCode ? (
                  <span
                    className="connection-profile-state-pill connection-profile-state-pill--public"
                    data-testid="connection-profile-public-only"
                  >
                    Public only
                  </span>
                ) : null}
              </div>
            </div>

            {props.heroExtra ? (
              <div
                className="connection-profile-hero-extra"
                data-testid="connection-profile-hero-extra"
              >
                {props.heroExtra}
              </div>
            ) : null}

            <div className="connection-profile-actions" data-testid="connection-profile-actions">
              {props.primaryAction}
              {props.secondaryActions}
            </div>
          </div>
        </section>

        {/* Public identity card */}
        <section
          className="connection-profile-card connection-profile-identity"
          data-testid="connection-profile-identity"
          data-identity-mode={identityMode}
          aria-labelledby="connection-profile-identity-title"
        >
          <div className="connection-profile-card-head">
            <div className="connection-profile-card-head-main">
              {!isFriendCode ? (
                <span className="connection-profile-card-icon" aria-hidden>
                  <IconShield />
                </span>
              ) : null}
              <div>
                <p className="connection-profile-section-kicker">
                  {isFriendCode ? "Friend code" : "Public identity"}
                </p>
                <h4 id="connection-profile-identity-title" className="connection-profile-card-title">
                  {isFriendCode ? "Local label" : "Public identity"}
                </h4>
              </div>
            </div>
            {props.onCopyLink && !isFriendCode ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="connection-profile-copy-link"
                data-testid="connection-profile-copy-link"
                disabled={props.busy}
                onClick={props.onCopyLink}
              >
                <IconShare />
                Copy link
              </Button>
            ) : null}
          </div>

          <div className="connection-profile-key-row">
            {isFriendCode ? (
              <code
                className="connection-profile-pubkey connection-profile-pubkey--preview"
                data-testid="connection-profile-friend-code"
              >
                {props.displayName}
              </code>
            ) : (
              <code
                className="connection-profile-pubkey connection-profile-pubkey--preview"
                data-testid="connection-profile-pubkey-preview"
                title={props.peerPubkey}
              >
                {truncateKeyPreview(props.peerPubkey)}
              </code>
            )}
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="connection-profile-copy-key"
              data-testid="connection-profile-copy-pubkey"
              disabled={props.busy}
              onClick={props.onCopyPubkey}
            >
              {isFriendCode ? "Copy" : "Copy key"}
            </Button>
          </div>

          {!isFriendCode ? (
            <details className="connection-profile-key-disclosure" data-testid="connection-profile-key-disclosure">
              <summary className="connection-profile-key-summary">
                Show full key
                <span className="muted connection-profile-key-summary-fp">{fingerprint}</span>
              </summary>
              <code
                className="connection-profile-pubkey"
                data-testid="connection-profile-pubkey"
              >
                {props.peerPubkey}
              </code>
            </details>
          ) : null}
        </section>

        {/* Connection status card */}
        {showStatus ? (
          <section
            className="connection-profile-card connection-profile-status"
            data-testid="connection-profile-status-card"
            aria-labelledby="connection-profile-status-title"
          >
            <div className="connection-profile-status-row">
              <span className="connection-profile-card-icon connection-profile-card-icon--muted" aria-hidden>
                <IconRadio />
              </span>
              <div className="connection-profile-status-copy">
                <div className="connection-profile-status-kicker-row">
                  <p className="connection-profile-section-kicker">Connection status</p>
                  {isTrusted ? (
                    <span
                      className="connection-profile-state-pill connection-profile-state-pill--presence"
                      data-testid="connection-profile-status-presence"
                      data-presence-invent="false"
                    >
                      <span className="connection-profile-presence-dot" aria-hidden />
                      Offline
                    </span>
                  ) : null}
                </div>
                <h4 data-testid="connection-profile-status-title">{props.statusTitle}</h4>
                {props.statusBody.trim() ? (
                  <p className="muted" data-testid="connection-profile-status-body">
                    {props.statusBody}
                  </p>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}

        {/* Trust & Safety — donor chrome · Soft L3 invent not claimed */}
        {showTrustSafety ? (
          <section
            className="connection-profile-card connection-profile-trust-safety"
            data-testid="connection-profile-trust-safety"
            data-soft-l3-invent="false"
            data-pass-invent="false"
          >
            {props.trustSafety}
          </section>
        ) : null}

        {/* Management controls card */}
        {props.managementActions ? (
          <section
            className="connection-profile-management-wrap"
            data-testid="connection-profile-management"
            aria-label="Management controls"
          >
            <p className="connection-profile-section-kicker connection-profile-section-kicker--danger">
              <span className="connection-profile-danger-dot" aria-hidden />
              Management controls
            </p>
            <div className="connection-profile-card connection-profile-management">
              <div className="connection-profile-management-list">
                {props.managementActions}
              </div>
            </div>
          </section>
        ) : null}

        {props.footer}
      </div>
    </div>
  );

  if (isStage) {
    return (
      <section
        className="network-product-stage connection-profile-stage"
        data-testid="connection-profile"
        data-layout="stage"
        data-native-faces={NATIVE_FACES_WAVE2_STAMP}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        data-crm-state={props.crmState}
        data-contact-sheet="true"
        data-identity-mode={identityMode}
        data-density="donor-seamless"
        aria-labelledby="connection-profile-title"
      >
        {panel}
      </section>
    );
  }

  return (
    <div
      className="connection-profile-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="connection-profile-title"
      data-testid="connection-profile"
      data-layout="overlay"
      data-native-faces={NATIVE_FACES_WAVE2_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-crm-state={props.crmState}
      data-contact-sheet="true"
      data-identity-mode={identityMode}
      data-density="donor-seamless"
      onClick={props.onClose}
    >
      {panel}
    </div>
  );
}
