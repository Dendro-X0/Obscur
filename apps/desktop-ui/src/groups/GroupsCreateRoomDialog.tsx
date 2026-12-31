/**
 * HFR19 / CFW1 densify — Create New Group (donor community create).
 * Ports createJoined(name) · ≠ Soft L3 invent · ≠ multiparty sync Pass · ≠ team workspace Pass.
 */

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { HUMAN_FIRST_HFR19_STAMP } from "../human-first-remaster-hfr19";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type GroupsCreateHostingTier = "quick" | "team";
export type GroupsCreateDiscoveryId = "open" | "listed" | "invite";

export type GroupsCreateRoomDialogProps = Readonly<{
  open: boolean;
  busy: boolean;
  roomName: string;
  onRoomNameChange: (value: string) => void;
  onClose: () => void;
  onSubmit: (event: FormEvent) => void;
  /** Optional default relay host label · ≠ live relay health Pass. */
  defaultRelayHost?: string;
}>;

const DEFAULT_RELAY_HOST = "nos.lol";

const IconPeople = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="groups-create-icon-svg">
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

const IconCamera = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="groups-create-icon-svg">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3l2-3h8l2 3h3a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
    />
  </svg>
);

const DISCOVERY_COPY: Record<GroupsCreateDiscoveryId, string> = {
  open: "Open — visible on this device face · public directory Pass not claimed.",
  listed: "Listed — honesty chrome only · decentralized registry Pass not claimed.",
  invite: "Invite only — join via direct invite; not listed for discovery.",
};

export function GroupsCreateRoomDialog(props: GroupsCreateRoomDialogProps) {
  const { t } = useRemasterI18n();
  const [hostingTier, setHostingTier] = useState<GroupsCreateHostingTier>("quick");
  const [discovery, setDiscovery] = useState<GroupsCreateDiscoveryId>("invite");
  const [about, setAbout] = useState("");
  const [consent, setConsent] = useState(false);
  const relayHost = (props.defaultRelayHost ?? DEFAULT_RELAY_HOST).trim() || DEFAULT_RELAY_HOST;

  useEffect(() => {
    if (!props.open) {
      return;
    }
    setHostingTier("quick");
    setDiscovery("invite");
    setAbout("");
    setConsent(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        props.onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    const input = document.getElementById("groups-create-name");
    if (input instanceof HTMLElement) {
      input.focus();
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [props.open, props.onClose]);

  if (!props.open) {
    return null;
  }

  const nameReady = props.roomName.trim().length > 0;
  const consentReady = hostingTier !== "quick" || consent;
  const canCreate = nameReady && consentReady && !props.busy;
  const hint = !nameReady
    ? "Enter a community name to enable Create."
    : hostingTier === "quick" && !consent
      ? "Confirm public Quiet limits to enable Create."
      : hostingTier === "team"
        ? "Team workspace directory Pass not claimed · create stays a local room."
        : null;

  return (
    <div
      className="groups-create-room-dialog groups-create-room-dialog--pb8v1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="groups-create-title"
      data-testid="groups-create-room-dialog"
      data-density="donor-cards"
      data-obscur-visual={`${HUMAN_FIRST_HFR19_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-pass-invent="false"
      data-soft-l3-invent="false"
      onClick={props.onClose}
    >
      <div
        className="groups-create-room-dialog-panel groups-create-room-dialog-panel--donor groups-create-room-dialog-panel--pb8v1"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="groups-create-room-dialog-header">
          <div className="groups-create-header-main">
            <span className="groups-create-hero-icon" aria-hidden>
              <IconPeople />
            </span>
            <div>
              <h3 id="groups-create-title" data-testid="groups-create-title">
                Create New Group
              </h3>
              <p className="muted" data-testid="groups-create-lede">
                Start a quick group on a public or private relay — encrypted chat works; team
                features need a hosted workspace.
              </p>
            </div>
          </div>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="groups-create-close"
            data-testid="groups-create-close"
            onClick={props.onClose}
            aria-label={t("groups.create.close")}
          >
            ✕
          </Button>
        </header>

        <form
          className="groups-create-room-form"
          onSubmit={(event) => {
            if (!canCreate) {
              event.preventDefault();
              return;
            }
            props.onSubmit(event);
          }}
          data-testid="groups-create-form"
        >
          <section className="groups-create-section" data-testid="groups-create-hosting">
            <p className="groups-create-kicker">Hosting tier</p>
            <div className="groups-create-hosting-grid">
              <div className="groups-create-hosting-main">
                <button
                  type="button"
                  className="groups-create-tier-card"
                  data-testid="groups-create-tier-quick"
                  data-active={hostingTier === "quick" ? "true" : "false"}
                  onClick={() => setHostingTier("quick")}
                >
                  <strong>Quick group</strong>
                  <span className="muted">
                    Public Quiet or any writable relay. Best for trials and small chats.
                  </span>
                </button>
                <button
                  type="button"
                  className="groups-create-tier-card"
                  data-testid="groups-create-tier-team"
                  data-active={hostingTier === "team" ? "true" : "false"}
                  onClick={() => setHostingTier("team")}
                >
                  <strong>Team workspace</strong>
                  <span className="muted">
                    Private or operator-controlled relay with coordination directory.
                  </span>
                </button>
              </div>
              <aside
                className="groups-create-limits"
                data-testid="groups-create-quiet-limits"
              >
                <p className="groups-create-limits-title">Public Quiet limits</p>
                <ul>
                  <li>Delete-for-all is not guaranteed on public relays.</li>
                  <li>Enterprise directory controls need a hosted workspace.</li>
                  <li>Live roster parity needs coordination — Soft L3 invent not claimed.</li>
                </ul>
                <p className="muted">
                  Prefer Team workspace on a private wss:// relay for full control · team
                  directory Pass not claimed here.
                </p>
              </aside>
            </div>
          </section>

          <section className="groups-create-section" data-testid="groups-create-identity">
            <p className="groups-create-kicker">Group identity</p>
            <div className="groups-create-identity-row">
              <div
                className="groups-create-avatar-slot"
                data-testid="groups-create-avatar-slot"
                aria-hidden
              >
                <IconCamera />
              </div>
              <div className="groups-create-identity-fields">
                <div className="groups-create-field">
                  <Label htmlFor="groups-create-name" data-testid="groups-create-name-label">
                    Group name
                  </Label>
                  <Input
                    id="groups-create-name"
                    data-testid="groups-create-name"
                    value={props.roomName}
                    onChange={(event) => props.onRoomNameChange(event.target.value)}
                    placeholder="Enter community name"
                    disabled={props.busy}
                  />
                  <span className="sr-only" data-testid="groups-create-name-placeholder">
                    Enter community name
                  </span>
                </div>
                <div className="groups-create-field">
                  <Label htmlFor="groups-create-about">Description</Label>
                  <textarea
                    id="groups-create-about"
                    className="groups-create-about"
                    data-testid="groups-create-about"
                    value={about}
                    onChange={(event) => setAbout(event.target.value)}
                    placeholder="What is this group about?"
                    rows={3}
                    disabled={props.busy}
                  />
                  <p className="muted">Description stays on this face · about sync Pass not claimed.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="groups-create-section" data-testid="groups-create-relay">
            <p className="groups-create-kicker">Relay host</p>
            <div className="groups-create-relay-row">
              <Input
                data-testid="groups-create-relay-host"
                value={relayHost}
                readOnly
                disabled
                aria-label="Relay host"
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-create-relay-select"
                disabled
              >
                Select
              </Button>
            </div>
            <p className="muted">
              This room publishes through the selected relay host while still following your
              current relay settings baseline · live relay bind Pass not claimed.
            </p>
            <p className="groups-create-relay-status" data-testid="groups-create-relay-status">
              Socket status honesty only — live latency Pass not claimed.
            </p>
          </section>

          <section className="groups-create-section" data-testid="groups-create-discovery">
            <p className="groups-create-kicker">Who can find this community</p>
            <div className="groups-create-discovery-pills" role="group" aria-label="Discovery honesty">
              {(
                [
                  ["open", "Open"],
                  ["listed", "Listed"],
                  ["invite", "Invite only"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className="groups-create-discovery-card"
                  data-testid={`groups-create-discovery-${id}`}
                  data-active={discovery === id ? "true" : "false"}
                  onClick={() => setDiscovery(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="muted" data-testid="groups-create-discovery-hint">
              {DISCOVERY_COPY[discovery]}
            </p>
          </section>

          <div className="groups-create-consent" data-testid="groups-create-consent">
            <label className="groups-create-consent-label">
              <input
                type="checkbox"
                data-testid="groups-create-consent-check"
                checked={consent}
                disabled={props.busy || hostingTier !== "quick"}
                onChange={(event) => setConsent(event.target.checked)}
              />
              <span>I understand public Quiet limits and want to continue.</span>
            </label>
            {hint ? (
              <p className="groups-create-hint" data-testid="groups-create-hint" role="status">
                {hint}
              </p>
            ) : null}
          </div>

          <div className="groups-create-actions auth-actions">
            <Button
              type="button"
              variant="ghost"
              data-testid="groups-create-cancel"
              onClick={props.onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              data-testid="groups-create-submit"
              disabled={!canCreate}
            >
              {props.busy ? t("groups.create.busy") : "Create Group"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
