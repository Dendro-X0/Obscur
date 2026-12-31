/**
 * CFW1/CFW2 / CMP1 — Community Manage shell (General · Participants · Governance · Safety).
 * Donor densify · ports for rename / members / leave · ≠ governance Pass · ≠ rotate-key Pass.
 */

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { EmptyState } from "@dweb/ui-kit/empty-state";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import {
  COMMUNITY_FACES_WAVE1_STAMP,
  COMMUNITY_MANAGE_SECTIONS,
  type CommunityManageSectionId,
} from "../community-faces-wave1";
import { COMMUNITY_FACES_WAVE2_STAMP } from "../community-faces-wave2";
import { COMMUNITY_MANAGE_POLISH_WAVE1_STAMP } from "../community-manage-polish-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { STRANGER_FIRST_IMPRESSION_WAVE2_STAMP } from "../stranger-first-impression-wave2";
import type { JoinedGroupRow } from "./ports";
import { GroupsMembershipPanel } from "./GroupsMembershipPanel";
import type { GroupsMembershipPanelProps } from "./GroupsMembershipPanel";

export type CommunityManageDoorProps = Readonly<{
  open: boolean;
  group: JoinedGroupRow;
  renameName: string;
  onRenameNameChange: (value: string) => void;
  onRename: (event: FormEvent) => void;
  busy: boolean;
  membership: GroupsMembershipPanelProps;
  initialSection?: CommunityManageSectionId;
  /** CFW2 — notifications On when not muted locally. */
  notificationsEnabled?: boolean;
  onNotificationsChange?: (enabled: boolean) => void;
  onShareInvite?: () => void;
  onExportBackup?: () => void;
  onPurgeLocal?: () => void;
  onClose: () => void;
  onOpenLeave: () => void;
  footer?: ReactNode;
}>;

const IconSliders = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-manage-nav-icon">
    <path fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
  </svg>
);

const IconPeople = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-manage-nav-icon">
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

const IconScales = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-manage-nav-icon">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3v18M5 7h14M5 7l-3 7a4 4 0 0 0 8 0L7 7M19 7l-3 7a4 4 0 0 0 8 0l-3-7"
    />
  </svg>
);

const IconShield = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-manage-nav-icon">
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

const SECTION_ICON: Record<CommunityManageSectionId, () => ReactNode> = {
  general: IconSliders,
  participants: IconPeople,
  governance: IconScales,
  safety: IconShield,
};

const SECTION_LEDE: Record<CommunityManageSectionId, string> = {
  general: "Name, avatar, and how this community appears on this device.",
  participants: "People in this room on this device.",
  governance: "Rename and removal proposals appear here when open.",
  safety: "Notifications, backup, and leave on this device.",
};

export function CommunityManageDoor(props: CommunityManageDoorProps) {
  const [section, setSection] = useState<CommunityManageSectionId>(
    props.initialSection ?? "general",
  );

  useEffect(() => {
    if (!props.open) {
      return;
    }
    setSection(props.initialSection ?? "general");
  }, [props.open, props.initialSection]);

  if (!props.open) {
    return null;
  }

  const initial = (props.group.name.trim()[0] ?? "?").toUpperCase();
  const relayHost = props.group.relayUrl.trim().replace(/^wss?:\/\//i, "") || "device-local";

  return (
    <div
      className="community-manage-overlay community-manage-overlay--cmp1 community-manage-overlay--pb8v1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="community-manage-title"
      data-testid="community-manage"
      data-density="donor-cards"
      data-community-faces={`${COMMUNITY_FACES_WAVE1_STAMP} ${COMMUNITY_FACES_WAVE2_STAMP}`}
      data-obscur-visual={`${COMMUNITY_MANAGE_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-cmp1={COMMUNITY_MANAGE_POLISH_WAVE1_STAMP}
      data-pass-invent="false"
      onClick={props.onClose}
    >
      <div
        className="community-manage-panel community-manage--cfw1 community-manage--cfw2 community-manage--sfi2 community-manage--donor community-manage--cmp1 community-manage-panel--pb8v1"
        data-sfi2={STRANGER_FIRST_IMPRESSION_WAVE2_STAMP}
        data-cmp1={COMMUNITY_MANAGE_POLISH_WAVE1_STAMP}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        onClick={(event) => event.stopPropagation()}
      >
        <aside className="community-manage-nav" data-testid="community-manage-nav">
          <div className="community-manage-nav-brand">
            <div className="community-manage-nav-avatar" aria-hidden>{initial}</div>
            <div>
              <strong data-testid="community-manage-nav-name">{props.group.name}</strong>
              <p className="community-manage-nav-meta">
                <span className="community-home-pill">Sovereign room</span>
                <span className="muted" data-testid="community-manage-nav-relay">{relayHost}</span>
              </p>
            </div>
          </div>
          <nav>
            {COMMUNITY_MANAGE_SECTIONS.map((row) => {
              const Icon = SECTION_ICON[row.id];
              return (
                <button
                  key={row.id}
                  type="button"
                  className="community-manage-nav-item"
                  data-testid={`community-manage-nav-${row.id}`}
                  data-active={section === row.id ? "true" : "false"}
                  onClick={() => setSection(row.id)}
                >
                  <Icon />
                  {row.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="community-manage-main">
          <header className="community-manage-main-header">
            <div>
              <h2 id="community-manage-title" data-testid="community-manage-title">
                {COMMUNITY_MANAGE_SECTIONS.find((row) => row.id === section)?.label ?? "Manage"}
              </h2>
              <p className="muted" data-testid="community-manage-lede">
                {SECTION_LEDE[section]}
              </p>
            </div>
            <div className="community-manage-main-header-actions">
              {props.onShareInvite ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="community-manage-share-header"
                  disabled={props.busy}
                  onClick={props.onShareInvite}
                >
                  Share invite
                </Button>
              ) : null}
              <Button
                type="button"
                size="sm"
                variant="ghost"
                className="community-manage-close-btn"
                data-testid="community-manage-close"
                onClick={props.onClose}
                aria-label="Close manage"
              >
                Close
              </Button>
            </div>
          </header>

          {section === "general" ? (
            <div className="community-manage-general" data-testid="community-manage-general">
              <form className="community-manage-form" onSubmit={props.onRename}>
                <div className="community-manage-field community-manage-avatar-field">
                  <Label>Avatar</Label>
                  <div className="community-manage-avatar-placeholder" data-testid="community-manage-avatar-slot">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="community-manage-nav-icon">
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3l2-3h8l2 3h3a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
                      />
                    </svg>
                    <span className="community-manage-avatar-cue" aria-hidden>+</span>
                  </div>
                  <p className="muted">Shown on this device’s community home.</p>
                  <p className="sr-only" data-lab-soak-panel="true">
                    Avatar sync Pass not claimed.
                  </p>
                </div>

                <div className="community-manage-field">
                  <Label htmlFor="community-manage-name">Community name</Label>
                  <Input
                    id="community-manage-name"
                    data-testid="community-manage-name"
                    value={props.renameName}
                    onChange={(event) => props.onRenameNameChange(event.target.value)}
                    disabled={props.busy}
                  />
                </div>

                <div className="community-manage-field">
                  <Label htmlFor="community-manage-about">About</Label>
                  <textarea
                    id="community-manage-about"
                    className="community-manage-about"
                    data-testid="community-manage-about"
                    placeholder="What is this community for?"
                    disabled
                    rows={3}
                  />
                  <p className="muted">Local rename only for now.</p>
                  <p className="sr-only" data-lab-soak-panel="true">
                    About sync Pass not claimed.
                  </p>
                </div>

                <div className="community-manage-discovery" data-testid="community-manage-discovery">
                  <p className="community-manage-field-label">Who can find this community</p>
                  <div className="community-manage-discovery-pills" role="group" aria-label="Discovery">
                    <button type="button" className="community-manage-discovery-card" data-active="true" disabled>
                      Open
                    </button>
                    <button type="button" className="community-manage-discovery-card" disabled>
                      Listed
                    </button>
                    <button type="button" className="community-manage-discovery-card" disabled>
                      Invite only
                    </button>
                  </div>
                  <p className="sr-only" data-lab-soak-panel="true">
                    Discovery directory Pass not claimed · pills are honesty chrome only.
                  </p>
                </div>

                <div className="community-manage-mode" data-testid="community-manage-mode">
                  <p className="muted">Room mode and relay host for this community.</p>
                  <p className="sr-only" data-lab-soak-panel="true">
                    Switch Interest ↔ Team · Soft L3 invent not claimed · host change Pass not claimed.
                  </p>
                  <div className="community-manage-mode-cards">
                    <div className="community-manage-mode-card" data-active="true">
                      <strong>Interest / Quick</strong>
                      <p className="muted">Sealed chat on the chosen relay.</p>
                    </div>
                    <div className="community-manage-mode-card">
                      <strong>Team workspace</strong>
                      <p className="muted">Coordination directory on a team relay.</p>
                    </div>
                  </div>
                  <div className="community-manage-field">
                    <Label htmlFor="community-manage-relay-host">Relay host</Label>
                    <Input
                      id="community-manage-relay-host"
                      data-testid="community-manage-relay-host"
                      value={relayHost}
                      readOnly
                      disabled
                    />
                    <p className="muted">From Settings → Relays when available.</p>
                  </div>
                </div>

                <div className="community-manage-footer-actions">
                  <Button type="button" variant="ghost" onClick={props.onClose}>
                    Cancel
                  </Button>
                  <Button type="submit" data-testid="community-manage-save" disabled={props.busy}>
                    Save changes
                  </Button>
                </div>
              </form>
            </div>
          ) : null}

          {section === "participants" ? (
            <div className="community-manage-participants" data-testid="community-manage-participants">
              <GroupsMembershipPanel {...props.membership} />
            </div>
          ) : null}

          {section === "governance" ? (
            <div
              className="community-manage-governance community-manage-governance--cmp1"
              data-testid="community-manage-governance"
            >
              <EmptyState
                type="rooms"
                title="No open proposals"
                description="Rename and removal proposals from members appear here for a vote."
                className="community-manage-empty community-manage-empty--cmp1 min-h-[12rem] sm:min-h-[14rem] p-3 sm:p-4"
              />
              <p
                className="sr-only"
                data-testid="community-manage-governance-empty"
                data-lab-soak-panel="true"
              >
                Governance voting Pass not claimed on remaster · Soft L3 invent not claimed.
              </p>
            </div>
          ) : null}

          {section === "safety" ? (
            <div
              data-testid="community-manage-safety"
              className="community-manage-safety"
              data-community-faces={COMMUNITY_FACES_WAVE2_STAMP}
            >
              <article className="community-manage-safety-row" data-testid="community-manage-notifications">
                <div className="community-manage-safety-copy">
                  <h3>Notifications</h3>
                  <p className="muted">Community activity alerts on this device.</p>
                  <p className="sr-only" data-lab-soak-panel="true">
                    Push delivery Pass not claimed.
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant={props.notificationsEnabled === false ? "outline" : "primary"}
                  data-testid="community-manage-notifications-toggle"
                  data-enabled={props.notificationsEnabled === false ? "false" : "true"}
                  disabled={props.busy || !props.onNotificationsChange}
                  onClick={() => {
                    props.onNotificationsChange?.(props.notificationsEnabled === false);
                  }}
                >
                  {props.notificationsEnabled === false ? "Off" : "On"}
                </Button>
              </article>

              <article className="community-manage-safety-row" data-testid="community-manage-invite-link">
                <div className="community-manage-safety-copy">
                  <h3>Invite link</h3>
                  <p className="muted">Share a join link from this device.</p>
                  <p className="sr-only" data-lab-soak-panel="true">
                    Live invite wire not claimed.
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="community-manage-share"
                  disabled={props.busy || !props.onShareInvite}
                  onClick={() => props.onShareInvite?.()}
                >
                  Share
                </Button>
              </article>

              <article className="community-manage-safety-row">
                <div className="community-manage-safety-copy">
                  <h3>Rotate room key</h3>
                  <p className="muted">Distribute a new encryption key.</p>
                  <p className="sr-only" data-lab-soak-panel="true">
                    Key rotation Pass not claimed.
                  </p>
                </div>
                <Button type="button" size="sm" variant="outline" disabled>
                  Rotate
                </Button>
              </article>

              <article className="community-manage-safety-row">
                <div className="community-manage-safety-copy">
                  <h3>Backup</h3>
                  <p className="muted">Download metadata and keys as JSON.</p>
                  <p className="sr-only" data-lab-soak-panel="true">
                    Backup sync Pass not claimed.
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="community-manage-export"
                  disabled={props.busy || !props.onExportBackup}
                  onClick={() => props.onExportBackup?.()}
                >
                  Export
                </Button>
              </article>

              <div className="community-manage-danger" data-testid="community-manage-danger">
                <p className="community-leave-eyebrow">Danger zone</p>
                <article className="community-manage-safety-row community-manage-safety-row--danger">
                  <div className="community-manage-safety-copy">
                    <h3>Leave community</h3>
                    <p className="muted">
                      Remove yourself from this room. Last member disbands it on this device.
                    </p>
                    <p className="sr-only" data-lab-soak-panel="true">
                      Multiparty leave Pass not claimed.
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="community-manage-leave"
                    onClick={() => {
                      props.onClose();
                      props.onOpenLeave();
                    }}
                  >
                    Leave
                  </Button>
                </article>
                <article className="community-manage-safety-row community-manage-safety-row--danger">
                  <div className="community-manage-safety-copy">
                    <h3>Delete community data</h3>
                    <p className="muted">Irreversible purge on this device.</p>
                    <p className="sr-only" data-lab-soak-panel="true">
                      Multiparty purge Pass not claimed.
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="community-manage-purge"
                    disabled={props.busy || !props.onPurgeLocal}
                    onClick={() => props.onPurgeLocal?.()}
                  >
                    Purge
                  </Button>
                </article>
              </div>
            </div>
          ) : null}

          {props.footer}
        </div>
      </div>
    </div>
  );
}
