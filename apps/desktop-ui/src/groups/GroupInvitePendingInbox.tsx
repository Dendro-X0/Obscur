/**
 * Network Invitations — inbound group invite consent (Accept / Decline).
 * Same mutual path as CRM Invite · ≠ auto-join · Soft invent false.
 */

import { useEffect, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import type { DeliverHomeEnvelope } from "@obscur/private-trust-engine";
import { shortPeerLabel } from "../trust/ports";
import type { DmCarrierPort } from "../private-trust/broadcast-channel-dm-carrier";
import type { JoinedGroupsPorts } from "./ports";
import {
  GROUP_INVITE_PENDING_CHANGED_EVENT,
  listPendingGroupInvites,
  type PendingGroupInvite,
} from "./group-invite-pending-store";
import { respondGroupInviteConsent } from "./group-invite-consent-sync";

export type GroupInvitePendingInboxProps = Readonly<{
  selfPubkey: string;
  joinedGroupsPorts: JoinedGroupsPorts;
  carrier?: DmCarrierPort | null;
  deliverHomeEnvelope?: DeliverHomeEnvelope;
  onChanged?: () => void;
}>;

export function GroupInvitePendingInbox(props: GroupInvitePendingInboxProps) {
  const [rows, setRows] = useState<ReadonlyArray<PendingGroupInvite>>(() => listPendingGroupInvites());
  const [busyId, setBusyId] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    const refresh = (): void => {
      setRows(listPendingGroupInvites());
    };
    refresh();
    window.addEventListener(GROUP_INVITE_PENDING_CHANGED_EVENT, refresh);
    return () => window.removeEventListener(GROUP_INVITE_PENDING_CHANGED_EVENT, refresh);
  }, []);

  if (rows.length === 0) {
    return null;
  }

  const onRespond = (row: PendingGroupInvite, accept: boolean): void => {
    setBusyId(row.inviteId);
    setStatus(null);
    void (async () => {
      try {
        const result = await respondGroupInviteConsent({
          pending: row,
          selfPubkey: props.selfPubkey,
          joinedGroupsPorts: props.joinedGroupsPorts,
          accept,
          carrier: props.carrier,
          deliverHomeEnvelope: props.deliverHomeEnvelope,
        });
        if (result === "accepted") {
          setStatus(
            `Joined “${row.groupName}” · consent Accept · multiparty sync Pass not claimed`,
          );
        } else if (result === "declined") {
          setStatus(`Declined group invite from ${shortPeerLabel(row.fromPubkey)}`);
        } else {
          setStatus("Group invite response failed · Soft L3 invent not claimed");
        }
        setRows(listPendingGroupInvites());
        props.onChanged?.();
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Group invite response failed");
      } finally {
        setBusyId(null);
      }
    })();
  };

  return (
    <section
      className="group-invite-pending-inbox"
      data-testid="group-invite-pending-inbox"
      data-pass-invent="false"
      data-soft-l3-invent="false"
    >
      <header className="group-invite-pending-inbox-header">
        <h3 data-testid="group-invite-pending-title">Group invitations</h3>
        <p className="muted" data-testid="group-invite-pending-lede">
          Waiting on your Accept · same consent path as connection invites · Soft L3 invent not claimed
        </p>
      </header>
      <ul className="group-invite-pending-list" data-testid="group-invite-pending-list">
        {rows.map((row) => (
          <li
            key={row.inviteId}
            className="group-invite-pending-row"
            data-testid="group-invite-pending-row"
            data-invite-id={row.inviteId}
            data-group-id={row.groupId}
          >
            <div className="group-invite-pending-copy">
              <strong data-testid="group-invite-pending-name">{row.groupName}</strong>
              <span className="muted" data-testid="group-invite-pending-from">
                From {shortPeerLabel(row.fromPubkey)}
              </span>
            </div>
            <div className="group-invite-pending-actions">
              <Button
                type="button"
                size="sm"
                data-testid="group-invite-accept"
                disabled={busyId === row.inviteId}
                onClick={() => onRespond(row, true)}
              >
                Accept
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="group-invite-decline"
                disabled={busyId === row.inviteId}
                onClick={() => onRespond(row, false)}
              >
                Decline
              </Button>
            </div>
          </li>
        ))}
      </ul>
      {status ? (
        <p className="muted" data-testid="group-invite-pending-status" role="status">
          {status}
        </p>
      ) : null}
    </section>
  );
}
