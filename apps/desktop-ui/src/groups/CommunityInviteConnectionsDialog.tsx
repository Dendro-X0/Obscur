/**
 * CFW1 — Invite Connections dialog (donor densify).
 * Trusted CRM → inviteMember → peer Accept over DM carrier · Soft L3 invent not claimed.
 */

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { COMMUNITY_FACES_WAVE1_STAMP } from "../community-faces-wave1";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_EMPTY_LAB,
  STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_EMPTY_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_LEDE_LAB,
  STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_LEDE_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE12_STAMP,
  demoteCommunityInventLaundry,
} from "../stranger-first-impression-wave12-community";
import {
  resolvePeerDisplayLabel,
  shortPeerLabel,
  type TrustEdgeRow,
  type TrustPorts,
} from "../trust/ports";
import type { JoinedGroupsPorts } from "./ports";

export type CommunityInviteConnectionsDialogProps = Readonly<{
  open: boolean;
  groupId: string;
  groupName: string;
  groupsPorts: JoinedGroupsPorts;
  trustPorts?: TrustPorts | null;
  onClose: () => void;
  onInvited?: (status: string) => void;
  /** SFI12 — stranger face demotes Soft L3 / live invite invent. */
  demoFace?: boolean;
}>;

const IconPersonPlus = (): ReactNode => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="community-invite-hero-icon-svg">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6"
    />
  </svg>
);

export function CommunityInviteConnectionsDialog(
  props: CommunityInviteConnectionsDialogProps,
) {
  const strangerFace = props.demoFace !== false;
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState("");
  const [edges, setEdges] = useState<ReadonlyArray<TrustEdgeRow>>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const inviteLede = strangerFace
    ? STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_LEDE_PRODUCT(props.groupName)
    : STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_LEDE_LAB(props.groupName);
  const inviteEmpty = strangerFace
    ? STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_EMPTY_PRODUCT
    : STRANGER_FIRST_IMPRESSION_WAVE12_INVITE_EMPTY_LAB;

  useEffect(() => {
    if (!props.open) {
      return;
    }
    setQuery("");
    setSelected(null);
    setStatus(null);
    let cancelled = false;
    void (async () => {
      if (!props.trustPorts) {
        setEdges([]);
        return;
      }
      try {
        const rows = await props.trustPorts.listEdges();
        if (!cancelled) {
          setEdges(rows.filter((row) => row.state === "trusted" || row.state === "muted"));
        }
      } catch (error) {
        if (!cancelled) {
          setEdges([]);
          setStatus(error instanceof Error ? error.message : "CRM load failed");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.open, props.trustPorts]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return edges;
    }
    return edges.filter((row) => {
      const label = (row.displayLabel ?? "").toLowerCase();
      return row.peerPubkey.toLowerCase().includes(q) || label.includes(q);
    });
  }, [edges, query]);

  if (!props.open) {
    return null;
  }

  return (
    <div
      className="community-invite-overlay community-invite-overlay--pb8v1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="community-invite-title"
      data-testid="community-invite-connections"
      data-density="donor-cards"
      data-community-faces={COMMUNITY_FACES_WAVE1_STAMP}
      data-obscur-visual={`${COMMUNITY_FACES_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-pass-invent="false"
      onClick={props.onClose}
    >
      <div
        className={`community-invite-panel community-invite-panel--donor community-invite-panel--sfi12 community-invite-panel--pb8v1${strangerFace ? " community-invite-panel--stranger" : ""}`}
        data-sfi12={STRANGER_FIRST_IMPRESSION_WAVE12_STAMP}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        data-stranger-first={strangerFace ? "true" : "false"}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="community-invite-header">
          <div className="community-invite-header-main">
            <span className="community-invite-hero-icon" aria-hidden>
              <IconPersonPlus />
            </span>
            <div>
              <h3 id="community-invite-title" data-testid="community-invite-title">
                Invite Connections
              </h3>
              <p className="community-invite-eyebrow">Distribute group room key</p>
              <p className="muted" data-testid="community-invite-lede">
                {inviteLede}
              </p>
            </div>
          </div>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="community-invite-close"
            data-testid="community-invite-close"
            onClick={props.onClose}
            aria-label="Close invite"
          >
            ✕
          </Button>
        </header>

        <Input
          className="community-invite-search"
          data-testid="community-invite-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search your connections…"
          disabled={busy}
        />

        {!props.trustPorts ? (
          <p className="muted" data-testid="community-invite-crm-missing">
            Trust CRM unavailable · paste invites from Members still work.
          </p>
        ) : visible.length === 0 ? (
          <p className="muted" data-testid="community-invite-empty">
            {inviteEmpty}
          </p>
        ) : (
          <ul className="community-invite-list" data-testid="community-invite-list">
            {visible.map((row) => {
              const label = resolvePeerDisplayLabel(row.peerPubkey, row.displayLabel);
              const checked = selected === row.peerPubkey;
              return (
                <li key={row.peerPubkey}>
                  <button
                    type="button"
                    className="community-invite-row"
                    data-testid="community-invite-row"
                    data-peer-pubkey={row.peerPubkey}
                    data-selected={checked ? "true" : "false"}
                    onClick={() => setSelected(row.peerPubkey)}
                  >
                    <span className="community-invite-row-avatar" aria-hidden>
                      {(label[0] ?? "?").toUpperCase()}
                    </span>
                    <span className="community-invite-row-copy">
                      <strong>{label}</strong>
                      <span className="community-invite-row-meta">Trusted connection</span>
                      <span className="community-invite-row-meta">Identity hidden</span>
                    </span>
                    <span
                      className="community-invite-radio"
                      data-checked={checked ? "true" : "false"}
                      aria-hidden
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <div className="community-invite-actions">
          <Button type="button" variant="ghost" onClick={props.onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            data-testid="community-invite-submit"
            disabled={busy || !selected}
            onClick={() => {
              if (!selected) {
                return;
              }
              setBusy(true);
              void (async () => {
                try {
                  await props.groupsPorts.inviteMember({
                    groupId: props.groupId,
                    memberPubkey: selected,
                  });
                  const labMessage =
                    `Invitation sent · waiting for Accept · ${shortPeerLabel(selected)} · Soft L3 invent not claimed · ≠ multiparty sync Pass`;
                  const message = demoteCommunityInventLaundry(labMessage, strangerFace);
                  setStatus(message);
                  props.onInvited?.(labMessage);
                  props.onClose();
                } catch (error) {
                  setStatus(error instanceof Error ? error.message : "Invite failed");
                } finally {
                  setBusy(false);
                }
              })();
            }}
          >
            {busy ? "Inviting…" : "Invite"}
          </Button>
        </div>
        {status ? (
          <p className="muted" data-testid="community-invite-status" role="status">
            {status}
          </p>
        ) : null}
      </div>
    </div>
  );
}
