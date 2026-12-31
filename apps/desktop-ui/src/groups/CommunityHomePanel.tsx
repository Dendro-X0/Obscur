/**
 * CFW1 / SFI12 / PB8V1 — Community home (Connection-Profile-style single flow).
 * Hairline sections · Invite + Enter lead · Advanced folds relay · ≠ Soft L3 invent · ≠ multiparty Pass.
 */

import { useState, type ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { COMMUNITY_FACES_WAVE1_STAMP } from "../community-faces-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_LAB,
  STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE12_RELAY_STATUS_LAB,
  STRANGER_FIRST_IMPRESSION_WAVE12_RELAY_STATUS_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE12_STAMP,
} from "../stranger-first-impression-wave12-community";
import { STRANGER_FIRST_IMPRESSION_WAVE2_STAMP } from "../stranger-first-impression-wave2";
import { formatJoinedGroupLabel } from "./format-joined-group-label";
import type { JoinedGroupRow } from "./ports";

export type CommunityHomePanelProps = Readonly<{
  group: JoinedGroupRow;
  memberCount: number;
  onBackToNetwork: () => void;
  onEnterChat: () => void;
  onInvite: () => void;
  onManage: () => void;
  onOpenParticipants: () => void;
  onLeave: () => void;
  onBlockLocal?: () => void;
  /** Local mute / notifications · ≠ push invent. */
  onMuteLocal?: () => void;
  notificationsMuted?: boolean;
  /** Copy room id / share seed · ≠ live invite wire. */
  onShare?: () => void;
  /** When true, Enter stays visible but inactive with honest reason. */
  enterChatDisabled?: boolean;
  enterChatDisabledReason?: string;
  /** SFI12 — stranger face demotes registry / relay Pass invent. */
  demoFace?: boolean;
}>;

const IconShield = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-home-icon-svg">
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

const IconPeople = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-home-icon-svg">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
    />
  </svg>
);

const IconChat = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-home-icon-svg">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"
    />
  </svg>
);

const IconPlus = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-home-icon-svg">
    <path fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" d="M12 5v14M5 12h14" />
  </svg>
);

const IconGear = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-home-icon-svg">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9c.3.6.9 1 1.6 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
    />
  </svg>
);

const IconBell = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-home-icon-svg">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.7 1.7 0 0 0 3.4 0"
    />
  </svg>
);

const IconShare = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-home-icon-svg">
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

const IconExit = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-home-icon-svg">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"
    />
  </svg>
);

const IconRelay = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-home-icon-svg">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M18 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"
    />
  </svg>
);

const IconBan = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-home-icon-svg">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.75" />
    <path d="M7 7l10 10" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

const IconTrash = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-home-icon-svg">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"
    />
  </svg>
);

const memberLine = (count: number): string => (
  count === 1
    ? "1 member on this device"
    : `${count} members on this device`
);

export function CommunityHomePanel(props: CommunityHomePanelProps) {
  const strangerFace = props.demoFace !== false;
  const title = formatJoinedGroupLabel(props.group.name, props.group.id);
  const initial = (title.trim()[0] ?? "?").toUpperCase();
  const relay = props.group.relayUrl.trim() || "Local room · no relay URL";
  const relayHost = (() => {
    const raw = props.group.relayUrl.trim();
    if (!raw) {
      return "device-local";
    }
    return raw.replace(/^wss?:\/\//i, "");
  })();
  const registryCopy = strangerFace
    ? STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_PRODUCT
    : STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_LAB;
  const relayStatus = strangerFace
    ? STRANGER_FIRST_IMPRESSION_WAVE12_RELAY_STATUS_PRODUCT(relayHost)
    : STRANGER_FIRST_IMPRESSION_WAVE12_RELAY_STATUS_LAB(relayHost);
  const enterDisabled = props.enterChatDisabled === true;
  const enterReason = (props.enterChatDisabledReason ?? "").trim()
    || (enterDisabled
      ? "Chat opens when the room thread is ready on this device."
      : "Opens the local room thread on this device.");
  const [advancedOpen, setAdvancedOpen] = useState(false);

  return (
    <section
      className={`community-home community-home--cfw1 community-home--sfi2 community-home--sfi12 community-home--seamless community-home--pb8v1${strangerFace ? " community-home--stranger" : ""}`}
      data-testid="community-home"
      data-density="seamless-profile"
      data-obscur-visual={`${COMMUNITY_FACES_WAVE1_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE2_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE12_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-community-faces={COMMUNITY_FACES_WAVE1_STAMP}
      data-sfi2={STRANGER_FIRST_IMPRESSION_WAVE2_STAMP}
      data-sfi12={STRANGER_FIRST_IMPRESSION_WAVE12_STAMP}
      data-stranger-first={strangerFace ? "true" : "false"}
      data-group-id={props.group.id}
      data-pass-invent="false"
      data-soft-l3-invent="false"
    >
      <button
        type="button"
        className="community-home-back"
        data-testid="community-home-back"
        onClick={props.onBackToNetwork}
      >
        ← Back to Network
      </button>

      <div className="community-home-hero" data-testid="community-home-hero">
        <div className="community-home-avatar" aria-hidden data-testid="community-home-avatar">
          <span className="community-home-avatar-glyph">{initial}</span>
          <span className="community-home-avatar-dot" />
        </div>
        <div className="community-home-hero-copy">
          <h2 data-testid="community-home-title">{title}</h2>
          <p className="community-home-members" data-testid="community-access-meta">
            {memberLine(props.memberCount)}
          </p>
          <p className="muted community-home-tagline" data-testid="community-home-tagline">
            Private room on this device. Invite people you trust — chat stays sandboxed until peers accept.
          </p>
          <div className="community-home-primary-actions" data-testid="community-home-primary-actions">
            <Button
              type="button"
              className="community-home-cta community-home-cta--enter"
              data-testid="community-enter-chat"
              disabled={enterDisabled}
              aria-disabled={enterDisabled ? "true" : undefined}
              title={enterDisabled ? enterReason : undefined}
              onClick={props.onEnterChat}
            >
              <IconChat />
              Enter Community Chat
            </Button>
            <Button
              type="button"
              variant="outline"
              className="community-home-cta"
              data-testid="community-invite-open"
              onClick={props.onInvite}
            >
              <IconPlus />
              Invite
            </Button>
            <Button
              type="button"
              variant="outline"
              className="community-home-cta"
              data-testid="community-manage-open"
              onClick={props.onManage}
              aria-label="Manage community"
            >
              <IconGear />
              Manage
            </Button>
          </div>
          <p
            className={`community-home-enter-hint${enterDisabled ? " community-home-enter-hint--blocked" : ""}`}
            data-testid="community-enter-chat-hint"
            role="status"
          >
            {enterReason}
          </p>
          <div className="community-home-secondary-actions" data-testid="community-home-secondary-actions">
            {props.onMuteLocal ? (
              <button
                type="button"
                className="community-home-icon-btn"
                data-testid="community-home-mute"
                data-muted={props.notificationsMuted ? "true" : "false"}
                aria-label={props.notificationsMuted ? "Unmute community" : "Mute community"}
                onClick={props.onMuteLocal}
              >
                <IconBell />
              </button>
            ) : null}
            {props.onShare ? (
              <button
                type="button"
                className="community-home-icon-btn"
                data-testid="community-home-share"
                aria-label="Share room id"
                onClick={props.onShare}
              >
                <IconShare />
              </button>
            ) : null}
            <button
              type="button"
              className="community-home-icon-btn"
              data-testid="community-home-exit"
              aria-label="Leave community"
              onClick={props.onLeave}
            >
              <IconExit />
            </button>
          </div>
        </div>
      </div>

      <div className="community-home-flow" data-testid="community-home-flow">
        <section className="community-home-section" data-testid="community-access-card">
          <header className="community-home-section-header">
            <span className="community-home-card-icon" aria-hidden>
              <IconPeople />
            </span>
            <div className="community-home-section-copy">
              <h3>People</h3>
              <p className="muted">
                Browse members on this device. Invites need Accept — same consent path as DMs.
              </p>
            </div>
          </header>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="community-home-card-cta"
            data-testid="community-open-participants"
            onClick={props.onOpenParticipants}
          >
            Open Participants
          </Button>
        </section>

        <section className="community-home-section" data-testid="community-registry-card">
          <header className="community-home-section-header">
            <span className="community-home-card-icon" aria-hidden>
              <IconShield />
            </span>
            <div className="community-home-section-copy">
              <h3>Privacy</h3>
              <p className="muted" data-testid="community-registry-copy">
                {registryCopy}
              </p>
            </div>
          </header>
          <span
            className="community-home-pill community-home-pill--storage"
            data-testid="community-encrypted-storage"
          >
            Encrypted storage
          </span>
        </section>

        <details
          className="community-home-advanced"
          data-testid="community-relay-card"
          open={advancedOpen}
          onToggle={(event) => {
            setAdvancedOpen((event.target as HTMLDetailsElement).open);
          }}
        >
          <summary className="community-home-advanced-summary">
            <span className="community-home-card-icon" aria-hidden>
              <IconRelay />
            </span>
            <span>Advanced · relay</span>
          </summary>
          <div className="community-home-advanced-body">
            <code className="community-home-relay-url" data-testid="community-relay-url">
              {relay}
            </code>
            <p className="community-home-relay-status" data-testid="community-relay-status">
              <span className="community-home-relay-dot" aria-hidden />
              {relayStatus}
            </p>
          </div>
        </details>
      </div>

      <section
        className="community-home-personal"
        data-testid="community-personal-controls"
      >
        <p className="community-home-personal-eyebrow">
          <span className="community-home-danger-dot" aria-hidden />
          Personal controls
        </p>
        <p className="muted">
          Block or leave on this device only. Manage covers members, notifications, and invites.
        </p>
        <div className="community-home-personal-list" data-testid="community-personal-list">
          {props.onBlockLocal ? (
            <button
              type="button"
              className="community-home-personal-row"
              data-testid="community-block-local"
              onClick={props.onBlockLocal}
            >
              <span className="community-home-personal-icon" aria-hidden>
                <IconBan />
              </span>
              <span className="community-home-personal-copy">
                <span className="community-home-personal-title">Block community</span>
                <span className="muted">Hide this community from your inbox and stop notifications.</span>
              </span>
            </button>
          ) : null}
          <button
            type="button"
            className="community-home-personal-row"
            data-testid="community-leave-open"
            onClick={props.onLeave}
          >
            <span className="community-home-personal-icon" aria-hidden>
              <IconTrash />
            </span>
            <span className="community-home-personal-copy">
              <span className="community-home-personal-title">Leave community</span>
              <span className="muted">
                Confirm removal of local room data (keeps your account).
              </span>
            </span>
          </button>
        </div>
      </section>
    </section>
  );
}
