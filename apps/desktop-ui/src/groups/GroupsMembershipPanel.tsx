/**
 * GA9b / CMP1 — stranger Groups membership product face (roster · invite · remove).
 * Device-local · ≠ invent multiparty sync Pass · ≠ live invite wire · ≠ PWA dump.
 */

import type { FormEvent } from "react";
import { Button } from "@dweb/ui-kit/button";
import { EmptyState } from "@dweb/ui-kit/empty-state";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { COMMUNITY_MANAGE_POLISH_WAVE1_STAMP } from "../community-manage-polish-wave1";
import { GA9B_STAMP } from "../ga9-groups-membership";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import type { GroupMemberRow } from "./ports";

export type GroupsMembershipPanelProps = Readonly<{
  members: ReadonlyArray<GroupMemberRow>;
  visibleMembers: ReadonlyArray<GroupMemberRow>;
  membersFilter: string;
  invitePubkey: string;
  busy: boolean;
  membersError: string | null;
  onMembersFilterChange: (value: string) => void;
  onClearMembersFilter: () => void;
  onInvitePubkeyChange: (value: string) => void;
  onRefreshMembers: () => void;
  onInvite: (event: FormEvent) => void;
  onRemoveMember: (memberPubkey: string) => void;
}>;

const shortMember = (pubkey: string): string => {
  const trimmed = pubkey.trim();
  if (trimmed.length <= 16) {
    return trimmed || "—";
  }
  return `${trimmed.slice(0, 10)}…${trimmed.slice(-4)}`;
};

const roleLabel = (role: GroupMemberRow["role"]): string => {
  if (role === "self") {
    return "You";
  }
  if (role === "invited") {
    return "Invited";
  }
  return role;
};

export function GroupsMembershipPanel(props: GroupsMembershipPanelProps) {
  const filterActive = Boolean(props.membersFilter.trim());
  const emptyTestId = props.members.length > 0 && filterActive
    ? "groups-members-filter-empty"
    : "groups-members-empty";
  const emptyCopy = props.members.length > 0 && filterActive
    ? "No members match this filter."
    : "No members yet — invite someone by public key for this room on this device.";

  return (
    <div
      className="groups-members groups-membership-panel groups-membership-panel--cmp1 groups-membership-panel--pb8v1 rounded-[24px] border border-border/55 bg-card/50 p-4 backdrop-blur-xl"
      data-testid="groups-members"
      data-obscur-visual={`${GA9B_STAMP} ${COMMUNITY_MANAGE_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-cmp1={COMMUNITY_MANAGE_POLISH_WAVE1_STAMP}
    >
      <h3 data-testid="groups-members-title">Members</h3>
      <p className="muted" data-testid="groups-members-lede">
        People in this room on this device.
      </p>
      <p
        className="sr-only"
        data-testid="groups-roster-honesty"
        data-lab-soak-panel="true"
      >
        Device roster · multiparty sync Pass not claimed · ≠ live invite wire · Soft L3 invent not claimed
      </p>
      <div className="auth-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="groups-members-refresh"
          disabled={props.busy}
          onClick={props.onRefreshMembers}
        >
          Refresh members
        </Button>
      </div>
      {props.membersError ? (
        <div className="auth-actions">
          <p className="muted" role="alert" data-testid="groups-members-error">
            {props.membersError}
          </p>
        </div>
      ) : null}
      {props.members.length > 0 ? (
        <div className="auth-field">
          <Label htmlFor="groups-members-filter" data-testid="groups-members-filter-label">
            Filter members
          </Label>
          <Input
            id="groups-members-filter"
            data-testid="groups-members-filter"
            value={props.membersFilter}
            onChange={(event) => props.onMembersFilterChange(event.target.value)}
            placeholder="Pubkey or role…"
            disabled={props.busy}
            spellCheck={false}
          />
          <span className="sr-only" data-testid="groups-members-filter-placeholder">
            Pubkey or role…
          </span>
          {filterActive ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="groups-members-filter-clear"
              disabled={props.busy}
              onClick={props.onClearMembersFilter}
            >
              Clear members filter
            </Button>
          ) : null}
          <p className="muted" data-testid="groups-members-count">
            Members: {props.visibleMembers.length}
            {filterActive ? ` · filtered from ${props.members.length}` : ""}
          </p>
          <p className="sr-only" data-lab-soak-panel="true">
            Local membership · multiparty sync Pass invent not claimed
          </p>
        </div>
      ) : null}
      {props.visibleMembers.length > 0 ? (
        <ul data-testid="groups-members-list" className="groups-members-list">
          {props.visibleMembers.map((member) => (
            <li
              key={`${member.groupId}:${member.memberPubkey}`}
              className="groups-member-row"
              data-testid="groups-members-row"
              data-role={member.role}
            >
              <span className="groups-member-main">
                <span data-testid="groups-member-pubkey">
                  {shortMember(member.memberPubkey)}
                </span>
                <span
                  className="groups-member-role-pill"
                  data-testid="groups-member-role"
                  data-role={member.role}
                >
                  {roleLabel(member.role)}
                </span>
              </span>
              {member.role !== "self" ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-member-remove"
                  disabled={props.busy}
                  onClick={() => props.onRemoveMember(member.memberPubkey)}
                >
                  Remove
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <div data-testid={emptyTestId}>
          <EmptyState
            type="contacts"
            title={filterActive ? "No matching members" : "No members yet"}
            description={emptyCopy}
            className="groups-members-empty--cmp1 min-h-[10rem] p-3"
          />
        </div>
      )}
      <form
        className="auth-form groups-invite-form"
        onSubmit={props.onInvite}
        data-testid="groups-invite-form"
      >
        <div className="auth-field">
          <Label htmlFor="groups-invite-pubkey" data-testid="groups-invite-pubkey-label">
            Invite by public key
          </Label>
          <Input
            id="groups-invite-pubkey"
            data-testid="groups-invite-pubkey"
            value={props.invitePubkey}
            onChange={(event) => props.onInvitePubkeyChange(event.target.value)}
            placeholder="npub or hex"
            disabled={props.busy}
          />
          <span className="sr-only" data-testid="groups-invite-pubkey-placeholder">
            npub or hex · local roster only
          </span>
          <p className="muted" data-testid="groups-invite-honesty">
            Adds to this device’s roster.
          </p>
          <p className="sr-only" data-lab-soak-panel="true">
            Live invite wire not claimed
          </p>
        </div>
        <div className="auth-actions">
          <Button type="submit" data-testid="groups-invite-submit" disabled={props.busy}>
            {props.busy ? "Inviting…" : "Invite locally"}
          </Button>
        </div>
      </form>
    </div>
  );
}
