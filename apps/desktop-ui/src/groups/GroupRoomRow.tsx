/**
 * HFR19 / GVD1 / pb8v1 — Groups room list row via GroupRoomRowSurface.
 * PWA GroupCard list cue · ≠ Soft L3 invent · ≠ multiparty sync Pass · ≠ invent aesthetic · ≠ Search rewrite.
 */

import { GroupRoomRowSurface } from "../donor/GroupRoomRowSurface";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  formatJoinedGroupLabel,
  formatJoinedGroupSecondary,
} from "./format-joined-group-label";
import type { JoinedGroupRow } from "./ports";

export type GroupRoomRowFlags = Readonly<{
  pinned: boolean;
  muted: boolean;
  unread: boolean;
  archived: boolean;
  hasDraft: boolean;
  hasNote: boolean;
  active: boolean;
}>;

export type GroupRoomRowProps = Readonly<{
  row: JoinedGroupRow;
  flags: GroupRoomRowFlags;
  timeLabel: string;
  disabled?: boolean;
  /** Optional roster count when already hydrated · ≠ live multiparty Pass. */
  memberCount?: number;
  onOpen: () => void;
}>;

export function GroupRoomRow(props: GroupRoomRowProps) {
  const { row, flags } = props;
  const chips: string[] = [];
  if (flags.pinned) chips.push("Pinned");
  if (flags.muted) chips.push("Muted");
  if (flags.unread) chips.push("Unread");
  if (flags.archived) chips.push("Archived");
  if (flags.hasDraft) chips.push("Draft");
  if (flags.hasNote) chips.push("Note");

  const onDeviceOnly = !row.relayUrl.trim();

  return (
    <GroupRoomRowSurface
      groupId={row.id}
      label={formatJoinedGroupLabel(row.name, row.id)}
      secondary={formatJoinedGroupSecondary({
        relayUrl: row.relayUrl,
        kind: row.kind,
        memberCount: props.memberCount,
      })}
      timeLabel={props.timeLabel}
      stateChips={chips}
      active={flags.active}
      pinned={flags.pinned}
      muted={flags.muted}
      unread={flags.unread}
      archived={flags.archived}
      hasDraft={flags.hasDraft}
      hasNote={flags.hasNote}
      deviceScopeChip={onDeviceOnly ? "On device" : null}
      disabled={props.disabled}
      onOpen={props.onOpen}
      className={`group-room-row-host--${PRE_BETA8_VISUAL_PORT_STAMP}`}
    />
  );
}
