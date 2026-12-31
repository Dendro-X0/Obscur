/**
 * JIT1 — Requests / Junk triage list (Trust CRM edges).
 * Requests = connection requests (non-contacts) · Junk = blocked quarantine.
 * Donor densify · Soft L3 invent not claimed · ≠ spam-classifier Pass.
 */

import { Button } from "@dweb/ui-kit/button";
import { ConversationRowSurface } from "../../donor";
import type { TrustEdgeRow } from "../../trust/ports";
import { mapTrustEdgeToTriageRow } from "../trust-sidebar-lanes";

export type TriageInboxVariant = "requests" | "junk";

export type TriageInboxViewProps = Readonly<{
  variant: TriageInboxVariant;
  edges: ReadonlyArray<TrustEdgeRow>;
  busy?: boolean;
  onSelect?: (peerPubkey: string) => void;
  onAccept?: (peerPubkey: string) => void;
  onBlock?: (peerPubkey: string) => void;
  onUnblock?: (peerPubkey: string) => void;
  onOpenTrust?: () => void;
  /** Open Connection Profile for stranger-vs-contact actions. */
  onOpenProfile?: (peerPubkey: string) => void;
}>;

export function TriageInboxView(props: TriageInboxViewProps) {
  const busy = props.busy === true;
  const isJunk = props.variant === "junk";
  const emptyTitle = isJunk ? "No junk" : "No connection requests";
  const emptyLede = isJunk
    ? "Blocked people stay here. Unblock to clear the gate — messaging stays off until you connect again."
    : "When someone adds you, they land here — not in Chats. Accept to make them a contact.";

  if (props.edges.length === 0) {
    return (
      <div
        className="pt-triage-inbox pt-triage-inbox--empty"
        data-testid={`triage-inbox-${props.variant}`}
        data-triage-empty="true"
        data-obscur-visual="jit1"
      >
        <p className="pt-triage-inbox-title" data-testid={`triage-inbox-${props.variant}-title`}>
          {emptyTitle}
        </p>
        <p className="muted" data-testid={`triage-inbox-${props.variant}-lede`}>
          {emptyLede}
        </p>
        {props.onOpenTrust ? (
          <Button
            type="button"
            data-testid={`triage-inbox-${props.variant}-open-trust`}
            onClick={props.onOpenTrust}
          >
            Open Network
          </Button>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className="pt-triage-inbox"
      data-testid={`triage-inbox-${props.variant}`}
      data-triage-count={props.edges.length}
      data-obscur-visual="jit1"
      data-contact-lane={isJunk ? "junk" : "requests"}
    >
      <p className="pt-triage-inbox-title" data-testid={`triage-inbox-${props.variant}-title`}>
        {isJunk
          ? `Junk · ${props.edges.length}`
          : `Connection requests · ${props.edges.length}`}
      </p>
      <p className="muted" data-testid={`triage-inbox-${props.variant}-lede`}>
        {isJunk
          ? "Blocked on this device · not contacts"
          : "Non-contacts waiting for Accept · Chats stay contact-only"}
      </p>
      <span className="sr-only" data-lab-soak-panel="true" data-testid={`triage-inbox-${props.variant}-lab`}>
        {isJunk
          ? "Blocked on this device · Soft L3 invent not claimed"
          : "Connection requests · Soft L3 invent not claimed"}
      </span>
      <ul className="pt-triage-inbox-list" data-testid={`triage-inbox-${props.variant}-list`}>
        {props.edges.map((edge) => {
          const row = mapTrustEdgeToTriageRow(edge);
          return (
            <li
              key={row.id}
              className="pt-triage-inbox-item"
              data-testid={`triage-inbox-item-${props.variant}`}
              data-peer={row.id}
              data-crm-state={row.state}
            >
              <ConversationRowSurface
                id={row.id}
                label={row.label}
                preview={row.preview}
                selected={false}
                onSelect={(id) => {
                  props.onOpenProfile?.(id);
                  props.onSelect?.(id);
                }}
              />
              <div className="pt-triage-inbox-actions" data-testid="triage-inbox-item-actions">
                {!isJunk && props.onAccept ? (
                  <Button
                    type="button"
                    size="sm"
                    className="bg-gradient-primary"
                    disabled={busy}
                    data-testid="triage-inbox-accept"
                    onClick={() => props.onAccept?.(row.id)}
                  >
                    Accept
                  </Button>
                ) : null}
                {props.onOpenProfile ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={busy}
                    data-testid="triage-inbox-open-profile"
                    onClick={() => props.onOpenProfile?.(row.id)}
                  >
                    Profile
                  </Button>
                ) : null}
                {!isJunk && props.onBlock ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={busy}
                    data-testid="triage-inbox-block"
                    onClick={() => props.onBlock?.(row.id)}
                  >
                    Block
                  </Button>
                ) : null}
                {isJunk && props.onUnblock ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={busy}
                    data-testid="triage-inbox-unblock"
                    onClick={() => props.onUnblock?.(row.id)}
                  >
                    Unblock
                  </Button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
