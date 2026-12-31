import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { copyMessagePlaintext } from "../private-trust/copy-message-plaintext";
import {
  downloadThreadPlaintext,
  formatThreadPlaintext,
} from "../private-trust/export-thread-plaintext";
import {
  clearAllStarredMessages,
  isMessageStarred,
  listStarredMessages,
  setMessageStarred,
} from "../private-trust/message-stars";
import {
  buildThreadChromeItems,
  formatMessageTimestamp,
  isNearThreadBottom,
  partitionConversationListSections,
} from "../private-trust/chrome/product-shell";
import { scrollGroupThreadMessageIntoView } from "../private-trust/chrome/scroll-message-into-view";
import {
  collapseLongMessageBody,
  shouldCollapseLongMessage,
} from "../private-trust/chrome/long-message-body";
import { ConversationListSectionHeader } from "../donor/ConversationListSectionHeader";
import { ComposerDock } from "../donor/ComposerDock";
import { GroupsDirectoryChromeSurface } from "../donor/GroupsDirectoryChromeSurface";
import { JumpToLatestSurface } from "../donor/JumpToLatestSurface";
import { MessageBodyLinksSurface } from "../donor/MessageBodyLinksSurface";
import { ThreadDaySeparatorSurface } from "../donor/ThreadDaySeparatorSurface";
import { ThreadHeaderBar } from "../donor/ThreadHeaderBar";
import { UnreadDividerSurface } from "../donor/UnreadDividerSurface";
import { CHAT_THREAD_PARITY_CTP1_STAMP } from "../chat-thread-parity-ctp1";
import { HUMAN_FIRST_HFR8_COMPOSER_PLACEHOLDER } from "../human-first-remaster-hfr8";
import {
  ComposerView,
  EmptyThreadView,
  insertComposerQuickEmoji,
} from "../private-trust/chrome";
import {
  formatReplyQuotedPlaintext,
  truncateReplySnippet,
  type ReplyQuoteCue,
} from "../private-trust/reply-quote-cue";
import {
  clearAllThreadNotes,
  listThreadNoteScopeIds,
  readThreadNote,
  writeThreadNote,
} from "../private-trust/thread-notes";
import { indexGroupThreadIntoLabSearch } from "../search/lab-message-search-live-index";
import { MessageSearchPanel } from "../search/MessageSearchPanel";
import type { MessageSearchHit, MessageSearchPorts } from "../search/message-search-ports";
import {
  clearAllArchivedGroups,
  isGroupArchived,
  listArchivedGroups,
  setGroupArchived,
} from "./group-archives";
import { GroupRoomRow } from "./GroupRoomRow";
import {
  GROUP_THREAD_FANOUT_INGESTED_EVENT,
  MULTIPARTY_THREAD_FANOUT_CLAIMABLE,
} from "./group-thread-fanout-sync";
import { toast } from "@dweb/ui-kit/toast";
import { RemasterConfirmDialog } from "../shell/RemasterConfirmDialog";
import { GroupsCreateRoomDialog } from "./GroupsCreateRoomDialog";
import { GroupsEmptyState } from "./GroupsEmptyState";
import { COMMUNITY_FACES_WAVE1_STAMP, type CommunityFaceId } from "../community-faces-wave1";
import { GROUPS_VISUAL_DONOR_WAVE1_STAMP } from "../groups-visual-donor-wave1";
import { GROUPS_VISUAL_DONOR_WAVE2_STAMP } from "../groups-visual-donor-wave2";
import { STRANGER_FIRST_IMPRESSION_WAVE1_STAMP } from "../stranger-first-impression-wave1";
import {
  STRANGER_FIRST_IMPRESSION_WAVE11_STAMP,
  demoteGroupsInventLaundry,
} from "../stranger-first-impression-wave11-groups";
import {
  STRANGER_FIRST_IMPRESSION_WAVE12_STAMP,
  demoteCommunityInventLaundry,
} from "../stranger-first-impression-wave12-community";
import type { TrustPorts } from "../trust/ports";
import { CommunityHomePanel } from "./CommunityHomePanel";
import { CommunityInviteConnectionsDialog } from "./CommunityInviteConnectionsDialog";
import { CommunityLeavePanel } from "./CommunityLeavePanel";
import { CommunityManageDoor } from "./CommunityManageDoor";
import { GroupsMembershipPanel } from "./GroupsMembershipPanel";
import { GroupsProductHeader } from "./GroupsProductHeader";
import { GroupsScopeNav } from "./GroupsScopeNav";
import { S3_VISUAL_STAMP } from "./s3-groups-budgets";
import { GroupsSummaryStrip } from "./GroupsSummaryStrip";
import {
  HUMAN_FIRST_HFR19_CREATE_CTA,
  HUMAN_FIRST_HFR19_STAMP,
  type GroupsScopeId,
} from "../human-first-remaster-hfr19";
import { HUMAN_FIRST_HFR24_STAMP } from "../human-first-remaster-hfr24";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { HUMAN_FIRST_HFR34_STAMP } from "../human-first-remaster-hfr34";
import {
  compareJoinedListRows,
  joinedListSortLabel,
  nextJoinedListSort,
  type JoinedListSort,
} from "./joined-list-sort";
import {
  clearAllGroupComposerDraftsViaPorts,
  clearGroupComposerDraftViaPorts,
  listGroupComposerDraftIdsViaPorts,
  loadGroupComposerDraftViaPorts,
  persistGroupComposerDraftViaPorts,
} from "./group-composer-draft-ports";
import { listGroupComposerDraftIds } from "./group-composer-drafts";
import {
  createGroupPreferringMessageSearchPorts,
} from "./group-message-search-ports";
import {
  clearAllMutedGroups,
  isGroupMuted,
  listMutedGroups,
  setGroupMuted,
} from "./group-mutes";
import {
  clearAllPinnedGroups,
  isGroupPinned,
  listPinnedGroups,
  setGroupPinned,
} from "./group-pins";
import {
  clearAllUnreadGroups,
  isGroupUnread,
  listUnreadGroups,
  setGroupUnread,
} from "./group-unread";
import type {
  GroupMemberRow,
  GroupThreadMessage,
  JoinedGroupRow,
  JoinedGroupsPorts,
} from "./ports";
import { toGroupThreadChromeMessages } from "./to-group-thread-chrome-messages";
import { startConferenceFromGroupWithSfuVideo } from "../voice/conference-from-group-sfu";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
} from "../voice/conference-room-ports";
import { createLabSfuPorts, type SfuPorts } from "../voice/sfu-ports";
import { proveGroupsMultipartyPeerVisibility } from "./groups-multiparty-peer-visibility";
import { MultipartySyncHonestyPanel } from "./MultipartySyncHonestyPanel";
import type { RemasterMultipartyWire } from "./remaster-multiparty-wire";
import { proveGroupsConferenceRoster } from "../voice/groups-conference-roster";
import { endGroupsConference } from "../voice/groups-conference-end";
import {
  joinGroupsConferenceMember,
  pickConferenceJoinPeerId,
} from "../voice/groups-conference-join-member";
import {
  leaveGroupsConferenceMember,
  pickConferenceLeavePeerId,
} from "../voice/groups-conference-leave-member";
import { leaveRejoinGroupsConferenceMember } from "../voice/groups-conference-leave-rejoin";
import { proveGroupsConferenceEndedRefuse } from "../voice/groups-conference-ended-refuse";
import { proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeave } from "../voice/groups-conference-ended-refuse-after-restart-after-last-leave";
import { proveGroupsConferenceFullRefuse } from "../voice/groups-conference-full-refuse";
import { proveGroupsConferenceLastLeaveEnd } from "../voice/groups-conference-last-leave-end";
import { proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeave } from "../voice/groups-conference-last-leave-end-after-restart-after-last-leave";
import { proveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave } from "../voice/groups-conference-restart-after-last-leave-end-after-restart-after-last-leave";
import { proveGroupsConferenceFullRefuseAfterRestartAfterLastLeave } from "../voice/groups-conference-full-refuse-after-restart-after-last-leave";
import { proveGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeave } from "../voice/groups-conference-join-after-leave-after-restart-after-last-leave";
import { proveGroupsConferenceLeaveAfterRestartAfterLastLeave } from "../voice/groups-conference-leave-after-restart-after-last-leave";
import { proveGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave } from "../voice/groups-conference-join-after-leave-after-restart-after-last-leave-end-after-restart-after-last-leave";
import { proveGroupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave } from "../voice/groups-conference-leave-after-restart-after-last-leave-end-after-restart-after-last-leave";
import { proveGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave } from "../voice/groups-conference-full-refuse-after-restart-after-last-leave-end-after-restart-after-last-leave";
import { proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave } from "../voice/groups-conference-ended-refuse-after-restart-after-last-leave-end-after-restart-after-last-leave";
import { proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave } from "../voice/groups-conference-last-leave-end-after-restart-after-last-leave-end-after-restart-after-last-leave";
import { proveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave } from "../voice/groups-conference-leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave";
import { proveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeave } from "../voice/groups-conference-leave-rejoin-after-restart-after-last-leave";
import { proveGroupsConferenceRestartAfterLastLeave } from "../voice/groups-conference-restart-after-last-leave";
import { restartGroupsConferenceAfterEnd } from "../voice/groups-conference-restart";

/**
 * R13 / R13b / R45 / R46 / R48 / R51 / R59 / R60 / R61 / R63 / R65 / R66 / R68 / R69 / R5i / R5m / R5o / R5p / R5q / R5r / R5s / R5t / R5u / R5v / R5w / R5x / R5y / R5z / R5aa / R5ab / R5ac / R5ad / R5ae / R5af / R5ag / R5ah / R5ai / R5aj —
 * Groups door + PD3 stranger depth + archive + conference→SFU prove · ≠ multiparty sync Pass · ≠ SFU video Pass · ≠ Soft L3 invent · ≠ PWA dump.
 */

export type GroupsDoorProps = Readonly<{
  onOpenTrust?: () => void;
  /** R13b/R45/R46 — kernel/lab joined groups (list + create + local thread). */
  joinedGroupsPorts?: JoinedGroupsPorts;
  /** R59/R60/R63/R68/R69 — profile scope for drafts + pins + mutes + unread + archives. */
  profileId?: string;
  /** R65 — local message search (group-preferring wrapper). */
  messageSearchPorts?: MessageSearchPorts;
  /** R65 — pending room id from chats/Settings search open. */
  pendingOpenGroupId?: string | null;
  onPendingOpenGroupConsumed?: () => void;
  /** U12 — pending event id from search open (scroll + highlight). */
  pendingHighlightEventId?: string | null;
  onPendingHighlightEventConsumed?: () => void;
  /** R5i — optional inject; defaults to lab conference ports. */
  conferenceRoomPorts?: ConferenceRoomPorts;
  /** R5o — optional SFU ports for Groups→conference→video attach; defaults to lab SFU. */
  sfuPorts?: SfuPorts;
  /** R5m — optional remaster multiparty wire for honesty panel. */
  multipartyWire?: RemasterMultipartyWire;
  /**
   * U-demo / hub CX — when true (stranger default), hide Groups conference lab prove stack.
   * Force show: pass false or set OBSCUR_GROUPS_CONFERENCE_LAB=1.
   */
  demoFace?: boolean;
  /** NVD1 — embed under Network directory (hide duplicate chrome). */
  embedded?: boolean;
  /** Increment to open Create Group dialog from Network Create Group. */
  createOpenRequestId?: number;
  /** Controlled search when Network owns the search field. */
  searchQuery?: string;
  /** CFW1 — Trust CRM for Invite Connections. */
  trustPorts?: TrustPorts | null;
}>;

export function GroupsDoor(props: GroupsDoorProps) {
  const embedded = props.embedded === true;
  /** SFI1 — stranger default hides bot/lab soak chrome. */
  const strangerFace = props.demoFace !== false;
  const draftProfileId = props.profileId?.trim() || "default";
  const showConferenceLabControls = (() => {
    try {
      const env = (import.meta as ImportMeta & {
        env?: Record<string, string | undefined>;
      }).env;
      if (env?.OBSCUR_GROUPS_CONFERENCE_LAB === "1") {
        return true;
      }
    } catch {
      // ignore
    }
    return props.demoFace === false;
  })();
  const conferencePorts = useMemo(
    () => props.conferenceRoomPorts ?? createLabConferenceRoomPorts(),
    [props.conferenceRoomPorts],
  );
  const sfuPorts = useMemo(
    () => props.sfuPorts ?? createLabSfuPorts({ operatorUrl: "https://sfu.lab.local" }),
    [props.sfuPorts],
  );
  const groupSearchPorts = useMemo(
    () => (props.messageSearchPorts
      ? createGroupPreferringMessageSearchPorts(props.messageSearchPorts)
      : null),
    [props.messageSearchPorts],
  );
  const [joined, setJoined] = useState<ReadonlyArray<JoinedGroupRow>>([]);
  const [listError, setListError] = useState<string | null>(null);
  const [roomName, setRoomName] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  useEffect(() => {
    if (!props.createOpenRequestId) {
      return;
    }
    setCreateOpen(true);
  }, [props.createOpenRequestId]);
  const [groupsScope, setGroupsScope] = useState<GroupsScopeId>("rooms");
  const [busy, setBusy] = useState(false);
  const [status, setStatusRaw] = useState<string | null>(null);
  /** SFI11+SFI12 — demote Soft L3 / multiparty / SFU / Community invent laundry on stranger face. */
  const setStatus = useCallback((line: string | null) => {
    if (line === null) {
      setStatusRaw(null);
      return;
    }
    setStatusRaw(
      demoteCommunityInventLaundry(
        demoteGroupsInventLaundry(line, strangerFace),
        strangerFace,
      ),
    );
  }, [strangerFace]);
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ReadonlyArray<GroupThreadMessage>>([]);
  const [threadError, setThreadError] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [members, setMembers] = useState<ReadonlyArray<GroupMemberRow>>([]);
  const [membersError, setMembersError] = useState<string | null>(null);
  const [invitePubkey, setInvitePubkey] = useState("");
  const [leaveConfirm, setLeaveConfirm] = useState(false);
  const [clearThreadConfirm, setClearThreadConfirm] = useState(false);
  /** CFW1 — community home / chat / leave stage. */
  const [communityFace, setCommunityFace] = useState<CommunityFaceId>("home");
  const [communityManageOpen, setCommunityManageOpen] = useState(false);
  const [communityInviteOpen, setCommunityInviteOpen] = useState(false);
  const [communityManageSectionParticipants, setCommunityManageSectionParticipants] = useState(false);
  const [renameName, setRenameName] = useState("");
  const [pinnedIds, setPinnedIds] = useState<ReadonlyArray<string>>(() => (
    listPinnedGroups(draftProfileId)
  ));
  const [mutedIds, setMutedIds] = useState<ReadonlyArray<string>>(() => (
    listMutedGroups(draftProfileId)
  ));
  const [unreadIds, setUnreadIds] = useState<ReadonlyArray<string>>(() => (
    listUnreadGroups(draftProfileId)
  ));
  const [archivedIds, setArchivedIds] = useState<ReadonlyArray<string>>(() => (
    listArchivedGroups(draftProfileId)
  ));
  const [showArchived, setShowArchived] = useState(false);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [showMutedOnly, setShowMutedOnly] = useState(false);
  const [hideMuted, setHideMuted] = useState(false);
  const [showPinnedOnly, setShowPinnedOnly] = useState(false);
  const [showDraftsOnly, setShowDraftsOnly] = useState(false);
  const [showNotesOnly, setShowNotesOnly] = useState(false);
  const [listSort, setListSort] = useState<JoinedListSort>("name-asc");
  const [relativeTimestamps, setRelativeTimestamps] = useState(false);
  const [noteScopeIds, setNoteScopeIds] = useState<ReadonlyArray<string>>(() => (
    listThreadNoteScopeIds(draftProfileId)
  ));
  const [draftScopeIds, setDraftScopeIds] = useState<ReadonlyArray<string>>(() => (
    listGroupComposerDraftIds(draftProfileId)
  ));
  const [joinedFilter, setJoinedFilter] = useState("");
  useEffect(() => {
    if (props.searchQuery === undefined) {
      return;
    }
    setJoinedFilter(props.searchQuery);
  }, [props.searchQuery]);
  const [membersFilter, setMembersFilter] = useState("");
  const [expandedMessageIds, setExpandedMessageIds] = useState<ReadonlyArray<string>>([]);
  const [replyCue, setReplyCue] = useState<ReplyQuoteCue | null>(null);
  const [starredIds, setStarredIds] = useState<ReadonlyArray<string>>(() => (
    listStarredMessages(draftProfileId)
  ));
  const [showStarredOnly, setShowStarredOnly] = useState(false);
  const [threadNoteDraft, setThreadNoteDraft] = useState("");
  const draftGroupRef = useRef<string | null>(null);
  const threadEndRef = useRef<HTMLLIElement | null>(null);
  const threadScrollRef = useRef<HTMLDivElement | null>(null);
  const [nearThreadBottom, setNearThreadBottom] = useState(true);
  const [highlightEventId, setHighlightEventId] = useState<string | null>(null);

  const activeGroup = joined.find((row) => row.id === activeGroupId) ?? null;

  const sortedJoined = (() => {
    const archived = new Set(archivedIds);
    const unread = new Set(unreadIds);
    const muted = new Set(mutedIds);
    const pinned = new Set(pinnedIds);
    const visible = showArchived
      ? joined
      : joined.filter((row) => !archived.has(row.id));
    const unreadScoped = showUnreadOnly
      ? visible.filter((row) => unread.has(row.id))
      : visible;
    const mutedScoped = showMutedOnly
      ? unreadScoped.filter((row) => muted.has(row.id))
      : unreadScoped;
    const hideMutedScoped = hideMuted
      ? mutedScoped.filter((row) => !muted.has(row.id))
      : mutedScoped;
    const pinnedScoped = showPinnedOnly
      ? hideMutedScoped.filter((row) => pinned.has(row.id))
      : hideMutedScoped;
    const drafts = new Set(draftScopeIds);
    const draftsScoped = showDraftsOnly
      ? pinnedScoped.filter((row) => (
        drafts.has(row.id)
        || (row.id === activeGroupId && draft.trim().length > 0)
      ))
      : pinnedScoped;
    const notes = new Set(noteScopeIds);
    const notesScoped = showNotesOnly
      ? draftsScoped.filter((row) => (
        notes.has(row.id)
        || (row.id === activeGroupId && threadNoteDraft.trim().length > 0)
      ))
      : draftsScoped;
    const q = joinedFilter.trim().toLowerCase();
    const filtered = q
      ? notesScoped.filter((row) => (
        row.name.toLowerCase().includes(q)
        || row.id.toLowerCase().includes(q)
        || (row.kind ?? "").toLowerCase().includes(q)
      ))
      : notesScoped;
    return [...filtered].sort((a, b) => {
      const pinned = new Set(pinnedIds);
      const muted = new Set(mutedIds);
      const unread = new Set(unreadIds);
      const aPinned = pinned.has(a.id) ? 1 : 0;
      const bPinned = pinned.has(b.id) ? 1 : 0;
      if (aPinned !== bPinned) {
        return bPinned - aPinned;
      }
      const aMuted = muted.has(a.id) ? 1 : 0;
      const bMuted = muted.has(b.id) ? 1 : 0;
      if (aMuted !== bMuted) {
        return aMuted - bMuted;
      }
      const aUnread = unread.has(a.id) ? 1 : 0;
      const bUnread = unread.has(b.id) ? 1 : 0;
      if (aUnread !== bUnread) {
        return bUnread - aUnread;
      }
      return compareJoinedListRows(a, b, listSort);
    });
  })();

  const joinedListSections = partitionConversationListSections(
    sortedJoined,
    pinnedIds,
    { restLabel: "Rooms" },
  );

  const onTogglePin = () => {
    if (!activeGroupId) {
      return;
    }
    const nextPinned = !isGroupPinned(draftProfileId, activeGroupId);
    const next = setGroupPinned(draftProfileId, activeGroupId, nextPinned);
    setPinnedIds(next);
    setStatus(
      nextPinned
        ? "Pinned locally · Soft L3 invent not claimed · ≠ multiparty sync Pass"
        : "Unpinned locally · Soft L3 invent not claimed · ≠ multiparty sync Pass",
    );
  };

  const onToggleMute = () => {
    if (!activeGroupId) {
      return;
    }
    const nextMuted = !isGroupMuted(draftProfileId, activeGroupId);
    const next = setGroupMuted(draftProfileId, activeGroupId, nextMuted);
    setMutedIds(next);
    setStatus(
      nextMuted
        ? "Muted locally · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ push invent"
        : "Unmuted locally · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ push invent",
    );
  };

  const onToggleUnread = () => {
    if (!activeGroupId) {
      return;
    }
    const nextUnread = !isGroupUnread(draftProfileId, activeGroupId);
    const next = setGroupUnread(draftProfileId, activeGroupId, nextUnread);
    setUnreadIds(next);
    setStatus(
      nextUnread
        ? "Marked unread locally · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ push invent"
        : "Marked read locally · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ push invent",
    );
  };

  const onToggleArchive = () => {
    if (!activeGroupId) {
      return;
    }
    const nextArchived = !isGroupArchived(draftProfileId, activeGroupId);
    const next = setGroupArchived(draftProfileId, activeGroupId, nextArchived);
    setArchivedIds(next);
    setStatus(
      nextArchived
        ? "Archived locally · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ peer remote archive"
        : "Unarchived · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ peer remote archive",
    );
    if (nextArchived && !showArchived) {
      setLeaveConfirm(false);
      setClearThreadConfirm(false);
      setActiveGroupId(null);
    }
  };

  const refreshJoined = async () => {
    if (!props.joinedGroupsPorts) {
      setJoined([]);
      setListError(null);
      return;
    }
    try {
      const rows = await props.joinedGroupsPorts.listJoined();
      setJoined(rows);
      setListError(null);
      if (activeGroupId && !rows.some((row) => row.id === activeGroupId)) {
        setActiveGroupId(null);
        setMessages([]);
        setMembers([]);
      }
    } catch (error) {
      setJoined([]);
      setListError(error instanceof Error ? error.message : String(error));
    }
  };

  const refreshThread = async (groupId: string) => {
    if (!props.joinedGroupsPorts) {
      setMessages([]);
      setThreadError(null);
      return;
    }
    try {
      const rows = await props.joinedGroupsPorts.listMessages(groupId);
      // Kernel returns newest-first; show oldest→newest in the thread.
      // Keep optimistic peer-ingest rows that K95 list coalesce may still omit.
      setMessages((prev) => {
        const fromStore = [...rows].reverse();
        const storeIds = new Set(fromStore.map((row) => row.eventId));
        const extras = prev.filter((row) => !storeIds.has(row.eventId));
        if (extras.length === 0) {
          return fromStore;
        }
        return [...fromStore, ...extras].sort(
          (a, b) => a.createdAtUnixMs - b.createdAtUnixMs,
        );
      });
      // F1a — index into raw lab search ports (wrapper strips indexDocument).
      indexGroupThreadIntoLabSearch(props.messageSearchPorts, rows);
      setThreadError(null);
    } catch (error) {
      setMessages([]);
      setThreadError(error instanceof Error ? error.message : String(error));
    }
  };

  const refreshMembers = async (groupId: string) => {
    if (!props.joinedGroupsPorts) {
      setMembers([]);
      setMembersError(null);
      return;
    }
    try {
      const rows = await props.joinedGroupsPorts.listMembers(groupId);
      setMembers(rows);
      setMembersError(null);
    } catch (error) {
      setMembers([]);
      setMembersError(error instanceof Error ? error.message : String(error));
    }
  };

  useEffect(() => {
    if (!props.joinedGroupsPorts) {
      setJoined([]);
      setListError(null);
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const rows = await props.joinedGroupsPorts!.listJoined();
        if (!cancelled) {
          setJoined(rows);
          setListError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setJoined([]);
          setListError(error instanceof Error ? error.message : String(error));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.joinedGroupsPorts]);

  /** P1.2 M4 — peer fanout ingest → merge into thread (bypass list coalesce) · Soft invent false. */
  useEffect(() => {
    if (typeof window === "undefined" || !props.joinedGroupsPorts) {
      return;
    }
    const onIngested = (event: Event): void => {
      const detail = (event as CustomEvent<{
        groupId?: string;
        eventId?: string;
        message?: {
          eventId: string;
          groupId: string;
          senderPubkey: string;
          plaintext: string;
          createdAtUnixMs: number;
          receivedAtUnixMs: number;
        };
      }>).detail;
      const groupId = detail?.groupId?.trim() || activeGroupId;
      if (!groupId) {
        return;
      }
      const inbound = detail?.message;
      const viewing = Boolean(activeGroupId && groupId === activeGroupId);
      if (inbound && inbound.groupId === groupId && inbound.eventId && viewing) {
        setMessages((prev) => {
          if (prev.some((row) => row.eventId === inbound.eventId)) {
            return prev;
          }
          // Thread is oldest→newest · append peer ingest · beats list coalesce.
          return [...prev, {
            eventId: inbound.eventId,
            groupId: inbound.groupId,
            senderPubkey: inbound.senderPubkey,
            plaintext: inbound.plaintext,
            createdAtUnixMs: inbound.createdAtUnixMs,
            receivedAtUnixMs: inbound.receivedAtUnixMs,
          }];
        });
      }
      // Deferred re-list after coalesce window · merge retained via refreshThread extras.
      window.setTimeout(() => {
        if (viewing) {
          void refreshThread(groupId);
        }
        void refreshJoined();
      }, 2_600);
    };
    window.addEventListener(GROUP_THREAD_FANOUT_INGESTED_EVENT, onIngested);
    return () => {
      window.removeEventListener(GROUP_THREAD_FANOUT_INGESTED_EVENT, onIngested);
    };
  }, [props.joinedGroupsPorts, activeGroupId]);

  useEffect(() => {
    if (!activeGroup) {
      setRenameName("");
      return;
    }
    setRenameName(activeGroup.name);
  }, [activeGroup]);

  useEffect(() => {
    setPinnedIds(listPinnedGroups(draftProfileId));
    setMutedIds(listMutedGroups(draftProfileId));
    setUnreadIds(listUnreadGroups(draftProfileId));
    setArchivedIds(listArchivedGroups(draftProfileId));
    setStarredIds(listStarredMessages(draftProfileId));
    setNoteScopeIds(listThreadNoteScopeIds(draftProfileId));
    void listGroupComposerDraftIdsViaPorts(props.joinedGroupsPorts, draftProfileId)
      .then((ids) => {
        setDraftScopeIds(ids);
      })
      .catch(() => undefined);
  }, [draftProfileId, props.joinedGroupsPorts]);

  useEffect(() => {
    const pending = props.pendingOpenGroupId?.trim() || "";
    if (!pending) {
      return;
    }
    setLeaveConfirm(false);
    setClearThreadConfirm(false);
    setCommunityManageOpen(false);
    setCommunityInviteOpen(false);
    setCommunityFace("chat");
    setActiveGroupId(pending);
    setStatus(
      `Opened search hit room ${pending.slice(0, 12)}… · Soft L3 invent not claimed · ≠ multiparty sync Pass`,
    );
    props.onPendingOpenGroupConsumed?.();
  }, [props.pendingOpenGroupId, props.onPendingOpenGroupConsumed]);

  useEffect(() => {
    const pending = props.pendingHighlightEventId?.trim() || "";
    if (!pending) {
      return;
    }
    setHighlightEventId(pending);
    props.onPendingHighlightEventConsumed?.();
  }, [props.pendingHighlightEventId, props.onPendingHighlightEventConsumed]);

  const onOpenGroupSearchHit = (hit: MessageSearchHit) => {
    const scopeId = hit.scopeId.trim();
    const eventId = hit.eventId.trim();
    if (!scopeId) {
      setStatus("Search hit missing scope");
      return;
    }
    setLeaveConfirm(false);
    setClearThreadConfirm(false);
    setCommunityManageOpen(false);
    setCommunityInviteOpen(false);
    setCommunityFace("chat");
    setActiveGroupId(scopeId);
    setHighlightEventId(eventId || null);
    const joinedKnown = joined.some((row) => row.id === scopeId);
    setStatus(
      joinedKnown
        ? `Opened search hit in Groups · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ cloud search invent`
        : `Opened scope ${scopeId.slice(0, 12)}… · room may not be joined locally · Soft L3 invent not claimed`,
    );
  };

  useEffect(() => {
    const previousId = draftGroupRef.current;
    const previousDraft = draft;
    if (previousId && previousId !== activeGroupId) {
      // F1d — ports-first draft persist · ≠ draft sync Pass · ≠ multiparty sync Pass.
      void persistGroupComposerDraftViaPorts(
        props.joinedGroupsPorts,
        draftProfileId,
        previousId,
        previousDraft,
      );
    }
    draftGroupRef.current = activeGroupId;
    setReplyCue(null);
    setShowStarredOnly(false);
    setMembersFilter("");
    setExpandedMessageIds([]);
    if (!activeGroupId) {
      setDraft("");
      setThreadNoteDraft("");
      return;
    }
    void loadGroupComposerDraftViaPorts(
      props.joinedGroupsPorts,
      draftProfileId,
      activeGroupId,
    ).then((text) => {
      setDraft(text);
    }).catch(() => {
      setDraft("");
    });
    setThreadNoteDraft(readThreadNote(draftProfileId, activeGroupId));
    void listGroupComposerDraftIdsViaPorts(props.joinedGroupsPorts, draftProfileId)
      .then((ids) => {
        setDraftScopeIds(ids);
      })
      .catch(() => undefined);
    setNoteScopeIds(listThreadNoteScopeIds(draftProfileId));
    // Opening a room clears local unread for that id.
    if (isGroupUnread(draftProfileId, activeGroupId)) {
      setUnreadIds(setGroupUnread(draftProfileId, activeGroupId, false));
    }
    // Only react to room / profile switches — not every draft keystroke.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional switch-only restore
  }, [activeGroupId, draftProfileId, props.joinedGroupsPorts]);

  useEffect(() => {
    if (!activeGroupId || !props.joinedGroupsPorts) {
      setMessages([]);
      setThreadError(null);
      setMembers([]);
      setMembersError(null);
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const [threadRows, memberRows] = await Promise.all([
          props.joinedGroupsPorts!.listMessages(activeGroupId),
          props.joinedGroupsPorts!.listMembers(activeGroupId),
        ]);
        if (!cancelled) {
          setMessages([...threadRows].reverse());
          // F1a — lab search live index · native no-op · ≠ search Pass.
          indexGroupThreadIntoLabSearch(props.messageSearchPorts, threadRows);
          setThreadError(null);
          setMembers(memberRows);
          setMembersError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setMessages([]);
          setThreadError(error instanceof Error ? error.message : String(error));
          setMembers([]);
          setMembersError(error instanceof Error ? error.message : String(error));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [activeGroupId, props.joinedGroupsPorts, props.messageSearchPorts]);

  const onCreate = (event: FormEvent) => {
    event.preventDefault();
    if (!props.joinedGroupsPorts) {
      setStatus("Create unavailable");
      return;
    }
    const name = roomName.trim();
    if (!name) {
      setStatus("Room name required");
      return;
    }
    setBusy(true);
    setStatus(null);
    void (async () => {
      try {
        const row = await props.joinedGroupsPorts!.createJoined({
          name,
          // Local row metadata only · live relay bind / Quiet publish Pass not claimed.
          relayUrl: "wss://nos.lol",
          kind: "private_trust",
        });
        setRoomName("");
        setCreateOpen(false);
        await refreshJoined();
        setCommunityManageOpen(false);
        setCommunityInviteOpen(false);
        setCommunityFace("home");
        setActiveGroupId(row.id);
        setStatus(
          `Created “${row.name}” · local private-trust room · multiparty sync Pass not claimed · Soft L3 invent not claimed`,
        );
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Create failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  /** CTP1 — ComposerView onSend · ports-first local save · ≠ multiparty sync Pass. */
  const onSend = () => {
    if (!props.joinedGroupsPorts || !activeGroupId) {
      setStatus("Select a room first");
      return;
    }
    const plaintext = formatReplyQuotedPlaintext(replyCue, draft);
    if (!plaintext) {
      setStatus("Message required");
      return;
    }
    setBusy(true);
    setStatus(null);
    void (async () => {
      try {
        await props.joinedGroupsPorts!.sendMessage({
          groupId: activeGroupId,
          plaintext,
        });
        // F1d — clear draft via ports · ≠ draft sync Pass.
        void clearGroupComposerDraftViaPorts(
          props.joinedGroupsPorts,
          draftProfileId,
          activeGroupId,
        );
        setDraft("");
        setDraftScopeIds((prev) => prev.filter((id) => id !== activeGroupId));
        setReplyCue(null);
        await refreshThread(activeGroupId);
        setStatus(
          strangerFace
            ? (MULTIPARTY_THREAD_FANOUT_CLAIMABLE
              ? "Saved · shared with mutual members when reachable · ≠ receipt invent"
              : "Saved on this device only · peers will not see this message yet")
            : (MULTIPARTY_THREAD_FANOUT_CLAIMABLE
              ? "Message saved · fanout to mutual members · ≠ delivered invent"
              : "Message saved locally · multiparty sync Pass not claimed · ≠ delivered invent"),
        );
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Send failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  const onExportThread = () => {
    if (!activeGroupId) {
      return;
    }
    const text = formatThreadPlaintext(
      messages.map((message) => ({
        sentAtUnixMs: message.createdAtUnixMs,
        senderLabel: message.senderPubkey.slice(0, 12),
        body: message.plaintext,
      })),
    );
    const ok = downloadThreadPlaintext(
      `obscur-group-${activeGroupId.slice(0, 12)}.txt`,
      text || "(empty thread)\n",
    );
    setStatus(
      ok
        ? "Exported local room plaintext · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ peer share invent"
        : "Export failed · Soft L3 invent not claimed · ≠ multiparty sync Pass",
    );
  };

  const visibleMessages = showStarredOnly
    ? messages.filter((message) => starredIds.includes(message.eventId))
    : messages;

  const groupThreadChromeItems = useMemo(
    () => buildThreadChromeItems(toGroupThreadChromeMessages(visibleMessages)),
    [visibleMessages],
  );

  useEffect(() => {
    const id = highlightEventId?.trim() || "";
    if (!id || !activeGroupId) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      scrollGroupThreadMessageIntoView({
        eventId: id,
        root: threadScrollRef.current,
      });
    });
    const clearTimer = window.setTimeout(() => {
      setHighlightEventId((current) => (current === id ? null : current));
    }, 2200);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(clearTimer);
    };
  }, [highlightEventId, activeGroupId, visibleMessages.length]);

  const visibleMembers = (() => {
    const q = membersFilter.trim().toLowerCase();
    if (!q) {
      return members;
    }
    return members.filter((member) => (
      member.memberPubkey.toLowerCase().includes(q)
      || member.role.toLowerCase().includes(q)
    ));
  })();

  const onMarkAllRead = () => {
    const next = clearAllUnreadGroups(draftProfileId);
    setUnreadIds(next);
    setStatus(
      "Marked all rooms read locally · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ push invent",
    );
  };

  const onClearAllStars = () => {
    const next = clearAllStarredMessages(draftProfileId);
    setStarredIds(next);
    setStatus(
      "Cleared all local stars · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ Continuity invent",
    );
  };

  const onClearAllMutes = () => {
    const next = clearAllMutedGroups(draftProfileId);
    setMutedIds(next);
    setStatus(
      "Cleared all local mutes · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ push invent",
    );
  };

  const onClearAllPins = () => {
    const next = clearAllPinnedGroups(draftProfileId);
    setPinnedIds(next);
    setStatus(
      "Cleared all local pins · Soft L3 invent not claimed · ≠ multiparty sync Pass",
    );
  };

  const onClearAllArchives = () => {
    const next = clearAllArchivedGroups(draftProfileId);
    setArchivedIds(next);
    setStatus(
      "Cleared all local archives · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ peer remote archive",
    );
  };

  const onClearAllNotes = () => {
    const next = clearAllThreadNotes(draftProfileId);
    setNoteScopeIds(next);
    setThreadNoteDraft("");
    setStatus(
      "Cleared all local notes · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ cloud notes invent",
    );
  };

  const onClearAllDrafts = () => {
    void (async () => {
      await clearAllGroupComposerDraftsViaPorts(props.joinedGroupsPorts, draftProfileId);
      const next = await listGroupComposerDraftIdsViaPorts(
        props.joinedGroupsPorts,
        draftProfileId,
      );
      setDraftScopeIds(next);
      setDraft("");
      setStatus(
        "Cleared all local drafts · Soft L3 invent not claimed · ≠ draft sync Pass · ≠ multiparty sync Pass",
      );
    })();
  };

  const onExportStarred = () => {
    if (!activeGroupId) {
      return;
    }
    const starred = messages.filter((message) => starredIds.includes(message.eventId));
    const text = formatThreadPlaintext(
      starred.map((message) => ({
        sentAtUnixMs: message.createdAtUnixMs,
        senderLabel: message.senderPubkey.slice(0, 12),
        body: message.plaintext,
      })),
    );
    const ok = downloadThreadPlaintext(
      `obscur-group-starred-${activeGroupId.slice(0, 12)}.txt`,
      text || "(no starred messages)\n",
    );
    setStatus(
      ok
        ? "Exported starred room plaintext · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ peer share invent"
        : "Export starred failed · Soft L3 invent not claimed · ≠ multiparty sync Pass",
    );
  };

  const onJumpToLatest = () => {
    threadEndRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
    setNearThreadBottom(true);
    setStatus(
      "Jumped to latest · Soft L3 invent not claimed · ≠ multiparty sync Pass",
    );
  };

  const onThreadScroll = () => {
    const el = threadScrollRef.current;
    if (!el) {
      return;
    }
    setNearThreadBottom(isNearThreadBottom({
      scrollTop: el.scrollTop,
      clientHeight: el.clientHeight,
      scrollHeight: el.scrollHeight,
    }));
  };

  useEffect(() => {
    const el = threadScrollRef.current;
    if (!el) {
      return;
    }
    setNearThreadBottom(isNearThreadBottom({
      scrollTop: el.scrollTop,
      clientHeight: el.clientHeight,
      scrollHeight: el.scrollHeight,
    }));
  }, [visibleMessages.length, activeGroupId]);

  const onCopyScopeId = () => {
    if (!activeGroupId) {
      return;
    }
    void (async () => {
      const ok = await copyMessagePlaintext(activeGroupId);
      setStatus(
        ok
          ? "Copied room id · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ peer share invent"
          : "Copy id failed · Soft L3 invent not claimed · ≠ multiparty sync Pass",
      );
    })();
  };

  /** CFW2 — copy local room id from Manage Share (≠ live invite wire). */
  const onCommunityShareInvite = () => {
    if (!activeGroup) {
      return;
    }
    void (async () => {
      const payload = `obscur-community:local:${activeGroup.id}`;
      const ok = await copyMessagePlaintext(payload);
      setStatus(
        ok
          ? `Copied local invite for “${activeGroup.name}” · live invite wire not claimed · Soft L3 invent not claimed`
          : "Share copy failed · live invite wire not claimed",
      );
    })();
  };

  /** CFW2 — export local group metadata JSON (≠ backup sync Pass). */
  const onCommunityExportBackup = () => {
    if (!activeGroup) {
      return;
    }
    try {
      const blob = new Blob([JSON.stringify({
        exportedAtUnixMs: Date.now(),
        group: activeGroup,
        members,
        honesty: {
          multipartySyncPass: false,
          liveInviteWire: false,
          backupSyncPass: false,
        },
      }, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      const safeName = activeGroup.name.trim().replace(/[^\w.-]+/g, "_") || "community";
      anchor.href = url;
      anchor.download = `obscur-community-${safeName}.json`;
      anchor.click();
      URL.revokeObjectURL(url);
      setStatus(
        `Exported local metadata for “${activeGroup.name}” · backup sync Pass not claimed · Soft L3 invent not claimed`,
      );
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Export failed");
    }
  };

  /** CFW2 — purge local residue then leaveJoined. */
  const onCommunityPurgeLocal = () => {
    if (!activeGroup || !props.joinedGroupsPorts) {
      return;
    }
    const groupId = activeGroup.id;
    const groupName = activeGroup.name;
    setBusy(true);
    setStatus(null);
    void (async () => {
      try {
        setMutedIds(setGroupMuted(draftProfileId, groupId, false));
        setPinnedIds(setGroupPinned(draftProfileId, groupId, false));
        setUnreadIds(setGroupUnread(draftProfileId, groupId, false));
        setArchivedIds(setGroupArchived(draftProfileId, groupId, false));
        if (!props.joinedGroupsPorts) {
          throw new Error("Joined groups ports unavailable");
        }
        await clearGroupComposerDraftViaPorts(
          props.joinedGroupsPorts,
          draftProfileId,
          groupId,
        );
        await props.joinedGroupsPorts.leaveJoined(groupId);
        setCommunityManageOpen(false);
        setCommunityInviteOpen(false);
        setCommunityFace("home");
        setActiveGroupId(null);
        setMessages([]);
        setMembers([]);
        await refreshJoined();
        setStatus(
          `Purged local data for “${groupName}” · multiparty leave Pass not claimed · Soft L3 invent not claimed`,
        );
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Purge failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  const onSaveThreadNote = () => {
    if (!activeGroupId) {
      return;
    }
    const saved = writeThreadNote(draftProfileId, activeGroupId, threadNoteDraft);
    setNoteScopeIds(listThreadNoteScopeIds(draftProfileId));
    setThreadNoteDraft(saved);
    setStatus(
      saved
        ? "Room note saved locally · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ cloud notes invent"
        : "Room note cleared · Soft L3 invent not claimed · ≠ multiparty sync Pass",
    );
  };

  const onInvite = (event: FormEvent) => {
    event.preventDefault();
    if (!props.joinedGroupsPorts || !activeGroupId) {
      setStatus("Select a room first");
      return;
    }
    const pubkey = invitePubkey.trim();
    if (!pubkey) {
      setStatus("Member pubkey required");
      return;
    }
    setBusy(true);
    setStatus(null);
    void (async () => {
      try {
        const member = await props.joinedGroupsPorts!.inviteMember({
          groupId: activeGroupId,
          memberPubkey: pubkey,
        });
        setInvitePubkey("");
        await refreshMembers(activeGroupId);
        setStatus(
          `Invited ${member.memberPubkey.slice(0, 12)}… locally · multiparty sync Pass not claimed`,
        );
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Invite failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  const onStartVoiceConference = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed");
      return;
    }
    const result = startConferenceFromGroupWithSfuVideo({
      ports: conferencePorts,
      sfu: sfuPorts,
      groupId: activeGroupId,
      members,
      markMeshOk: members.length >= 3,
      operatorUrl: sfuPorts.getStatus().operatorUrl ?? "https://sfu.lab.local",
    });
    setStatus(result.detail);
  };

  const onProveMultipartyPeerVisibility = () => {
    const wire = props.multipartyWire;
    if (!activeGroupId || !props.joinedGroupsPorts) {
      setStatus("Select a room first · multiparty sync Pass not claimed");
      return;
    }
    if (!wire) {
      setStatus("Multiparty wire unbound · multiparty sync Pass not claimed · ≠ live mesh");
      return;
    }
    setBusy(true);
    setStatus(null);
    void (async () => {
      try {
        const result = await proveGroupsMultipartyPeerVisibility({
          remasterPorts: props.joinedGroupsPorts!,
          peerPorts: wire.peerPorts,
          remasterPubkey: wire.remasterPubkey,
          peerPubkey: wire.peerPubkey,
          groupId: activeGroupId,
        });
        await refreshMembers(activeGroupId);
        await refreshThread(activeGroupId);
        setStatus(result.detail);
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Peer visibility prove failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  const onProveConferenceRoster = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 2) {
      setStatus("Need ≥2 members · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceRoster({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onEndVoiceConference = () => {
    const result = endGroupsConference({ ports: conferencePorts });
    setStatus(result.detail);
  };

  const onRestartVoiceConferenceAfterEnd = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 2) {
      setStatus("Need ≥2 members · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = restartGroupsConferenceAfterEnd({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
    });
    setStatus(result.detail);
  };

  const onLeaveConferenceMember = () => {
    const peerId = pickConferenceLeavePeerId(conferencePorts.getStatus());
    if (!peerId) {
      setStatus("Need open conference with ≥2 seated · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = leaveGroupsConferenceMember({
      ports: conferencePorts,
      peerId,
    });
    setStatus(result.detail);
  };

  const onJoinConferenceMember = () => {
    const peerId = pickConferenceJoinPeerId(
      conferencePorts.getStatus(),
      members.map((row) => row.memberPubkey),
    );
    if (!peerId) {
      setStatus("Need open conference + unseated group member · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = joinGroupsConferenceMember({
      ports: conferencePorts,
      peerId,
    });
    setStatus(result.detail);
  };

  const onLeaveRejoinConferenceMember = () => {
    const peerId = pickConferenceLeavePeerId(conferencePorts.getStatus());
    if (!peerId) {
      setStatus("Need open conference with ≥2 seated · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = leaveRejoinGroupsConferenceMember({
      ports: conferencePorts,
      peerId,
    });
    setStatus(result.detail);
  };

  const onProveConferenceFullRefuse = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 4) {
      setStatus("Need ≥4 members for full refuse · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceFullRefuse({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceEndedRefuse = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 2) {
      setStatus("Need ≥2 members for ended refuse · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceEndedRefuse({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceLastLeaveEnd = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 2) {
      setStatus("Need ≥2 members for last-leave end · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceLastLeaveEnd({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 2) {
      setStatus("Need ≥2 members for restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceLeaveAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 3) {
      setStatus("Need ≥3 members for leave after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceLeaveAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceJoinAfterLeaveAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 3) {
      setStatus("Need ≥3 members for join after leave after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceLeaveRejoinAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 3) {
      setStatus("Need ≥3 members for leave→rejoin after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceFullRefuseAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 4) {
      setStatus("Need ≥4 members for full refuse after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceFullRefuseAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceEndedRefuseAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 2) {
      setStatus("Need ≥2 members for ended refuse after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceLastLeaveEndAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 2) {
      setStatus("Need ≥2 members for last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 2) {
      setStatus("Need ≥2 members for restart after last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 3) {
      setStatus("Need ≥3 members for leave after restart after last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 3) {
      setStatus("Need ≥3 members for join after leave after restart after last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 3) {
      setStatus("Need ≥3 members for leave→rejoin after restart after last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 4) {
      setStatus("Need ≥4 members for full refuse after restart after last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 2) {
      setStatus("Need ≥2 members for ended refuse after restart after last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onProveConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = () => {
    if (!activeGroupId) {
      setStatus("Select a room first · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    if (members.length < 2) {
      setStatus("Need ≥2 members for last-leave end after restart after last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass");
      return;
    }
    const result = proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
      ports: conferencePorts,
      groupId: activeGroupId,
      members,
      startIfNeeded: true,
    });
    setStatus(result.detail);
  };

  const onRemoveMember = (memberPubkey: string) => {
    if (!props.joinedGroupsPorts || !activeGroupId) {
      return;
    }
    setBusy(true);
    setStatus(null);
    void (async () => {
      try {
        await props.joinedGroupsPorts!.removeMember({
          groupId: activeGroupId,
          memberPubkey,
        });
        await refreshMembers(activeGroupId);
        setStatus("Removed from local roster · multiparty sync Pass not claimed");
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Remove failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  const onConfirmLeave = () => {
    if (!props.joinedGroupsPorts || !activeGroupId) {
      return;
    }
    const leavingId = activeGroupId;
    const leavingName = activeGroup?.name ?? leavingId;
    setLeaveConfirm(false);
    setBusy(true);
    setStatus(null);
    void (async () => {
      try {
        await props.joinedGroupsPorts!.leaveJoined(leavingId);
        setActiveGroupId(null);
        setMessages([]);
        setMembers([]);
        await refreshJoined();
        setStatus(
          `Left “${leavingName}” locally · multiparty leave Pass not claimed`,
        );
        toast.success(`Left “${leavingName}” on this device`, { title: "Community" });
      } catch (error) {
        const message = error instanceof Error ? error.message : "Leave failed";
        setStatus(message);
        toast.error(message, { title: "Leave failed" });
      } finally {
        setBusy(false);
      }
    })();
  };

  const onRename = (event: FormEvent) => {
    event.preventDefault();
    if (!props.joinedGroupsPorts || !activeGroupId) {
      setStatus("Select a room first");
      return;
    }
    const name = renameName.trim();
    if (!name) {
      setStatus("Room name required");
      return;
    }
    setBusy(true);
    setStatus(null);
    void (async () => {
      try {
        const row = await props.joinedGroupsPorts!.renameJoined({
          groupId: activeGroupId,
          name,
        });
        await refreshJoined();
        setRenameName(row.name);
        setStatus(
          `Renamed to “${row.name}” · local only · multiparty rename Pass not claimed`,
        );
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Rename failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  const onConfirmClearThread = () => {
    if (!props.joinedGroupsPorts || !activeGroupId) {
      return;
    }
    const groupId = activeGroupId;
    setClearThreadConfirm(false);
    setBusy(true);
    setStatus(null);
    void (async () => {
      try {
        await props.joinedGroupsPorts!.clearLocalThread(groupId);
        await refreshThread(groupId);
        setStatus(
          "Cleared local thread · multiparty wipe Pass not claimed · ≠ peer remote wipe",
        );
        toast.success("Local thread cleared on this device", { title: "Community" });
      } catch (error) {
        const message = error instanceof Error ? error.message : "Clear thread failed";
        setStatus(message);
        toast.error(message, { title: "Clear failed" });
      } finally {
        setBusy(false);
      }
    })();
  };

  const onDeleteLocalMessage = (eventId: string) => {
    if (!props.joinedGroupsPorts || !activeGroupId) {
      return;
    }
    const groupId = activeGroupId;
    setBusy(true);
    setStatus(null);
    void (async () => {
      try {
        await props.joinedGroupsPorts!.deleteLocalMessage({
          groupId,
          eventId,
        });
        await refreshThread(groupId);
        setStatus(
          "Deleted locally · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ peer remote delete",
        );
      } catch (error) {
        setStatus(error instanceof Error ? error.message : "Delete failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  return (
    <section
      className={`groups-door groups-door--hfr24 groups-door--hfr34 groups-door--gvd1 groups-door--gvd2 groups-door--sfi1 groups-door--sfi11 groups-door--sfi12 groups-door--${PRE_BETA8_VISUAL_PORT_STAMP} product-door product-door-surface${embedded ? " groups-door--embedded" : ""}${strangerFace ? " groups-door--stranger" : ""}`}
      data-testid="groups-door"
      data-obscur-visual={`${HUMAN_FIRST_HFR24_STAMP} ${HUMAN_FIRST_HFR34_STAMP} ${GROUPS_VISUAL_DONOR_WAVE1_STAMP} ${GROUPS_VISUAL_DONOR_WAVE2_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE1_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE11_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE12_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-s3-visual={S3_VISUAL_STAMP}
      data-hfr19-visual={HUMAN_FIRST_HFR19_STAMP}
      data-groups-visual-donor="wave2"
      data-sfi11={STRANGER_FIRST_IMPRESSION_WAVE11_STAMP}
      data-sfi12={STRANGER_FIRST_IMPRESSION_WAVE12_STAMP}
      data-stranger-first={strangerFace ? "true" : "false"}
      data-stranger-lab-soak={strangerFace ? "demoted" : "visible"}
      data-embedded={embedded ? "true" : "false"}
    >
      <div
        className="groups-product-face product-directory-shell"
        data-testid="groups-directory-shell"
      >
      <div className="sr-only" data-lab-soak-panel="true" data-testid="groups-legacy-chrome-soak">
        <GroupsProductHeader />
        <GroupsSummaryStrip
          roomCount={joined.length}
          showingCount={sortedJoined.length}
          filterActive={Boolean(joinedFilter.trim()) || groupsScope !== "rooms"}
        />
      </div>

      <header className="sr-only" data-door-duplicate-header="true" data-lab-soak-panel="true">
        <h2 data-testid="groups-door-title">Groups</h2>
        <p className="lede" data-testid="groups-door-lede">
          Private-trust rooms on this device. 1:1 contacts stay in Trust (CRM). Not a Nostr
          community client · not a mainstream clone directory.
        </p>
      </header>

      {!strangerFace ? (
        <div
          className={embedded ? "groups-honesty sr-only" : "groups-honesty"}
          data-testid="groups-honesty"
          data-lab-soak-panel="true"
          role="status"
        >
          <p className="groups-honesty-summary" data-testid="groups-honesty-summary">
            Local membership + thread + rename · multiparty remaster wire L1 · multiparty sync Pass not claimed
          </p>
          <MultipartySyncHonestyPanel wire={props.multipartyWire} />
          <p className="groups-honesty-detail muted" data-testid="groups-honesty-detail">
            Create, chat, rename, leave, and local roster (invite/remove) store on this device.
            Live member sync / Soft L3 group Pass / PWA community CRDT are not claimed. Leave /
            invite / block for 1:1 stays on Trust.
          </p>
        </div>
      ) : (
        <div className="sr-only" data-lab-soak-panel="true" data-testid="groups-honesty">
          <p data-testid="groups-honesty-summary">
            Local membership + thread · multiparty sync Pass not claimed
          </p>
          <p data-testid="groups-honesty-detail">
            Soft L3 invent not claimed · invent Pass not claimed
          </p>
        </div>
      )}

      {props.joinedGroupsPorts ? (
        <>
          {!strangerFace && groupSearchPorts ? (
            <div data-lab-soak-panel="true" data-testid="groups-message-search-lab">
              <MessageSearchPanel
                ports={groupSearchPorts}
                testIdPrefix="groups"
                title="Group message search"
                honesty="Local store · prefers group hits"
                onOpenHit={onOpenGroupSearchHit}
              />
            </div>
          ) : null}

          <GroupsCreateRoomDialog
            open={createOpen}
            busy={busy}
            roomName={roomName}
            onRoomNameChange={setRoomName}
            onClose={() => setCreateOpen(false)}
            onSubmit={onCreate}
          />

          <GroupsDirectoryChromeSurface
            compact={embedded}
            title="Groups"
            honesty="Private-trust rooms on this device. One-to-one contacts stay in Trust."
            summary={`${joined.length} room${joined.length === 1 ? "" : "s"} on this device${joinedFilter.trim() || groupsScope !== "rooms" ? ` · showing ${sortedJoined.length}` : ""}`}
            toolbar={(
              <>
                <Button
                  type="button"
                  data-testid="groups-create-open"
                  disabled={busy}
                  onClick={() => setCreateOpen(true)}
                >
                  {HUMAN_FIRST_HFR19_CREATE_CTA}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-joined-refresh"
                  onClick={() => {
                    void refreshJoined();
                  }}
                  disabled={busy}
                >
                  Refresh
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-list-sort"
                  data-sort={listSort}
                  disabled={busy}
                  onClick={() => setListSort((value) => nextJoinedListSort(value))}
                >
                  Sort: {joinedListSortLabel(listSort)}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  data-testid="groups-mark-all-read"
                  disabled={busy || unreadIds.length === 0}
                  onClick={onMarkAllRead}
                >
                  Mark all read
                </Button>
              </>
            )}
            scopes={(
              <GroupsScopeNav
                active={groupsScope}
                disabled={busy}
                counts={{
                  rooms: joined.filter((row) => !archivedIds.includes(row.id)).length,
                  unread: unreadIds.length,
                  pinned: pinnedIds.length,
                  archived: archivedIds.length,
                }}
                onChange={(scope) => {
                  setGroupsScope(scope);
                  setShowUnreadOnly(scope === "unread");
                  setShowPinnedOnly(scope === "pinned");
                  setShowArchived(scope === "archived");
                  setShowMutedOnly(false);
                  setHideMuted(false);
                  setShowDraftsOnly(false);
                  setShowNotesOnly(false);
                }}
              />
            )}
            searchValue={joinedFilter}
            onSearchChange={setJoinedFilter}
            searchDisabled={busy}
            searchClear={joinedFilter.trim() ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                data-testid="groups-joined-filter-clear"
                disabled={busy}
                onClick={() => setJoinedFilter("")}
              >
                Clear
              </Button>
            ) : null}
            labMeta={(
              <div
                className={strangerFace ? "sr-only" : undefined}
                data-testid="groups-lab-meta"
                data-stranger-demoted={strangerFace ? "true" : "false"}
              >
<div className="auth-actions" data-lab-soak-panel="true" data-testid="groups-lab-filter-actions">
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-show-archived"
                data-show-archived={showArchived ? "true" : "false"}
                onClick={() => {
                  setShowArchived((value) => {
                    const next = !value;
                    setGroupsScope(next ? "archived" : "rooms");
                    return next;
                  });
                }}
                disabled={busy}
              >
                {showArchived
                  ? `Hide archived (${archivedIds.length})`
                  : `Show archived (${archivedIds.length})`}
              </Button>

              <div
                className="groups-lab-bulk-clear"
                data-testid="groups-lab-bulk-clear"
                data-lab-soak-panel="true"
              >
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-clear-mutes"
                disabled={busy || mutedIds.length === 0}
                onClick={onClearAllMutes}
              >
                Clear mutes ({mutedIds.length})
              </Button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-clear-pins"
                disabled={busy || pinnedIds.length === 0}
                onClick={onClearAllPins}
              >
                Clear pins ({pinnedIds.length})
              </Button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-clear-archives"
                disabled={busy || archivedIds.length === 0}
                onClick={onClearAllArchives}
              >
                Clear archives ({archivedIds.length})
              </Button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-clear-notes"
                disabled={busy || noteScopeIds.length === 0}
                onClick={onClearAllNotes}
              >
                Clear notes ({noteScopeIds.length})
              </Button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-clear-drafts"
                disabled={busy || draftScopeIds.length === 0}
                onClick={onClearAllDrafts}
              >
                Clear drafts ({draftScopeIds.length})
              </Button>
              </div>

              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-unread-only"
                data-active={showUnreadOnly ? "true" : "false"}
                disabled={busy}
                onClick={() => {
                  setShowUnreadOnly((value) => {
                    const next = !value;
                    setGroupsScope(next ? "unread" : "rooms");
                    if (next) {
                      setShowPinnedOnly(false);
                      setShowArchived(false);
                    }
                    return next;
                  });
                }}
              >
                {showUnreadOnly ? "Show all" : "Unread only"}
              </Button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-muted-only"
                data-active={showMutedOnly ? "true" : "false"}
                disabled={busy}
                onClick={() => setShowMutedOnly((value) => !value)}
              >
                {showMutedOnly ? "Show all" : "Muted only"}
              </Button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-hide-muted"
                data-active={hideMuted ? "true" : "false"}
                disabled={busy}
                onClick={() => setHideMuted((value) => !value)}
              >
                {hideMuted ? "Show muted" : "Hide muted"}
              </Button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-pinned-only"
                data-active={showPinnedOnly ? "true" : "false"}
                disabled={busy}
                onClick={() => {
                  setShowPinnedOnly((value) => {
                    const next = !value;
                    setGroupsScope(next ? "pinned" : "rooms");
                    if (next) {
                      setShowUnreadOnly(false);
                      setShowArchived(false);
                    }
                    return next;
                  });
                }}
              >
                {showPinnedOnly ? "Show all" : "Pinned only"}
              </Button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-drafts-only"
                data-active={showDraftsOnly ? "true" : "false"}
                disabled={busy}
                onClick={() => setShowDraftsOnly((value) => !value)}
              >
                {showDraftsOnly ? "Show all" : "Drafts only"}
              </Button>

              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="groups-notes-only"
                data-active={showNotesOnly ? "true" : "false"}
                disabled={busy}
                onClick={() => setShowNotesOnly((value) => !value)}
              >
                {showNotesOnly ? "Show all" : "Notes only"}
              </Button>

            </div>
            <div data-lab-soak-panel="true" data-testid="groups-lab-counts">
            <p className="groups-joined-label" data-testid="groups-joined-count">
              Joined on this device: {joined.length}
              {joinedFilter.trim() ? ` · showing ${sortedJoined.length}` : ""}
            </p>
            <p className="muted" data-testid="groups-notes-count">
              Notes: {noteScopeIds.length}
            </p>
            <p className="muted" data-testid="groups-drafts-count">
              Drafts: {draftScopeIds.length}
            </p>
            <p className="muted" data-testid="groups-stars-count">
              Stars: {starredIds.length}
            </p>
            <p className="muted" data-testid="groups-unread-count">
              Unread: {unreadIds.length}
            </p>
            <p className="muted" data-testid="groups-muted-count">
              Muted: {mutedIds.length}
            </p>
            <p className="muted" data-testid="groups-pinned-count">
              Pinned: {pinnedIds.length}
            </p>
            <p className="muted" data-testid="groups-archived-count">
              Archived: {archivedIds.length}
            </p>
            </div>
              </div>
            )}
          >
          <div
            className="groups-joined-readonly product-directory-well"
            data-testid="groups-joined-readonly"
            data-directory-well="true"
          >
{listError ? (
              <div
                className="auth-actions"
                data-lab-soak-panel="true"
                data-testid="groups-joined-error-lab"
              >
                <p className="muted" role="alert" data-testid="groups-joined-error">
                  {listError}
                </p>
              </div>
            ) : null}
            {sortedJoined.length > 0 ? (
              <ul
                className="groups-joined-list--gvd1"
                data-testid="groups-joined-list"
                data-groups-visual-donor="wave1"
              >

                {joinedListSections.map((section) => (
                  <li
                    key={section.id}
                    className="pt-conversation-list-section groups-joined-list-section"
                    data-testid="groups-joined-list-section"
                    data-section-id={section.id}
                  >
                    {joinedListSections.length > 1 ? (
                      <ConversationListSectionHeader
                        label={section.label}
                        sectionId={section.id}
                      />
                    ) : null}
                    <ul className="groups-joined-list-section-rows">
                      {section.rows.map((row) => {
                        const pinned = isGroupPinned(draftProfileId, row.id);
                        const muted = isGroupMuted(draftProfileId, row.id);
                        const unread = isGroupUnread(draftProfileId, row.id);
                        const archived = isGroupArchived(draftProfileId, row.id);
                        const hasDraft = draftScopeIds.includes(row.id)
                          || (row.id === activeGroupId && draft.trim().length > 0);
                        const hasNote = Boolean(readThreadNote(draftProfileId, row.id).trim())
                          || (row.id === activeGroupId && threadNoteDraft.trim().length > 0);
                        return (
                          <GroupRoomRow
                            key={row.id}
                            row={row}
                            disabled={busy}
                            flags={{
                              pinned,
                              muted,
                              unread,
                              archived,
                              hasDraft,
                              hasNote,
                              active: row.id === activeGroupId,
                            }}
                            timeLabel={formatMessageTimestamp(
                              row.joinedAtUnixMs,
                              relativeTimestamps ? "relative" : "clock",
                            )}
                            onOpen={() => {
                              setLeaveConfirm(false);
                              setClearThreadConfirm(false);
                              setCommunityManageOpen(false);
                              setCommunityInviteOpen(false);
                              setCommunityFace("home");
                              setActiveGroupId(row.id);
                            }}
                          />
                        );
                      })}
                    </ul>
                  </li>
                ))}
              </ul>
            ) : (
              <GroupsEmptyState
                filterActive={Boolean(joinedFilter.trim()) || groupsScope !== "rooms"}
                createAvailable={Boolean(props.joinedGroupsPorts)}
                onFocusCreate={() => setCreateOpen(true)}
                onOpenTrust={
                  sortedJoined.length === 0 ? props.onOpenTrust : undefined
                }
              />
            )}
          </div>
          </GroupsDirectoryChromeSurface>

          {activeGroup && communityFace === "home" && props.joinedGroupsPorts ? (
            <CommunityHomePanel
              group={activeGroup}
              memberCount={members.length}
              demoFace={strangerFace}
              enterChatDisabled={false}
              enterChatDisabledReason={
                strangerFace
                  ? "Opens the local room thread on this device."
                  : "Opens the local room thread · multiparty sync Pass not claimed"
              }
              onBackToNetwork={() => {
                setActiveGroupId(null);
                setCommunityFace("home");
                props.onOpenTrust?.();
              }}
              onEnterChat={() => setCommunityFace("chat")}
              onInvite={() => setCommunityInviteOpen(true)}
              onManage={() => {
                setCommunityManageSectionParticipants(false);
                setCommunityManageOpen(true);
              }}
              onOpenParticipants={() => {
                setCommunityManageSectionParticipants(true);
                setCommunityManageOpen(true);
              }}
              onLeave={() => setCommunityFace("leave")}
              notificationsMuted={isGroupMuted(draftProfileId, activeGroup.id)}
              onMuteLocal={onToggleMute}
              onShare={onCommunityShareInvite}
              onBlockLocal={() => {
                setStatus(
                  strangerFace
                    ? "Block kept on this device — inbox hide only."
                    : `Block community kept local · Soft L3 invent not claimed · multiparty sync Pass not claimed`,
                );
              }}
            />
          ) : null}

          {activeGroup && communityFace === "leave" && props.joinedGroupsPorts ? (
            <CommunityLeavePanel
              group={activeGroup}
              ports={props.joinedGroupsPorts}
              demoFace={strangerFace}
              onBack={() => setCommunityFace("home")}
              onLeft={() => {
                setActiveGroupId(null);
                setCommunityFace("home");
                setMessages([]);
                setMembers([]);
                void refreshJoined();
                setStatus(
                  `Left “${activeGroup.name}” locally · multiparty leave Pass not claimed`,
                );
              }}
            />
          ) : null}

          {activeGroup && communityFace === "chat" ? (
            <div
              className="groups-thread groups-room-workspace groups-room-workspace--ctp1"
              data-testid="groups-thread"
              data-group-id={activeGroup.id}
              data-obscur-visual={`${HUMAN_FIRST_HFR19_STAMP} ${CHAT_THREAD_PARITY_CTP1_STAMP}`}
              data-chat-thread-parity={CHAT_THREAD_PARITY_CTP1_STAMP}
              data-community-faces={COMMUNITY_FACES_WAVE1_STAMP}
            >
              <ThreadHeaderBar
                title={activeGroup.name}
                subtitle={strangerFace
                  ? null
                  : "Local thread · multiparty sync Pass not claimed"}
                className="groups-thread-header"
                onBack={() => setCommunityFace("home")}
                actions={(
                  <>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="groups-copy-scope-id"
                      disabled={busy}
                      onClick={onCopyScopeId}
                    >
                      Copy room id
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="groups-leave"
                      disabled={busy}
                      onClick={() => {
                        setClearThreadConfirm(false);
                        setLeaveConfirm(true);
                      }}
                    >
                      Leave room
                    </Button>
                  </>
                )}
              />
              <button
                type="button"
                className="sr-only"
                data-testid="community-back-to-home"
                onClick={() => setCommunityFace("home")}
              >
                Community home
              </button>
              <span className="sr-only" data-testid="groups-thread-title">
                {activeGroup.name}
              </span>
              {!strangerFace ? (
                <>
              <p className="muted" data-testid="groups-thread-honesty">
                Local thread · multiparty sync Pass not claimed
              </p>
              <form
                className="auth-form"
                onSubmit={onRename}
                data-testid="groups-rename-form"
              >

                <div className="auth-field">
                  <Label htmlFor="groups-rename-input" data-testid="groups-rename-input-label">Rename room (local)</Label>

                  <Input
                    id="groups-rename-input"
                    data-testid="groups-rename-input"
                    value={renameName}
                    onChange={(event) => setRenameName(event.target.value)}
                    placeholder="New room name"
                    disabled={busy}
                  />
                  <span className="sr-only" data-testid="groups-rename-input-placeholder">New room name</span>
                  </div>
                <div className="auth-actions">
                  <Button type="submit" data-testid="groups-rename-submit" disabled={busy}>
                    {busy ? "Renaming…" : "Rename locally"}
                  </Button>

                </div>
              </form>
              <div className="auth-actions" data-testid="groups-thread-lab-actions">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-pin-toggle"
                  disabled={busy}
                  onClick={onTogglePin}
                >
                  {isGroupPinned(draftProfileId, activeGroup.id) ? "Unpin" : "Pin"}
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-mute-toggle"
                  disabled={busy}
                  onClick={onToggleMute}
                >
                  {isGroupMuted(draftProfileId, activeGroup.id) ? "Unmute" : "Mute"}
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-unread-toggle"
                  disabled={busy}
                  onClick={onToggleUnread}
                >
                  {isGroupUnread(draftProfileId, activeGroup.id) ? "Mark read" : "Mark unread"}
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-archive-toggle"
                  disabled={busy}
                  onClick={onToggleArchive}
                >
                  {isGroupArchived(draftProfileId, activeGroup.id) ? "Unarchive" : "Archive"}
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-export-thread"
                  disabled={busy}
                  onClick={onExportThread}
                >
                  Export
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-jump-latest"
                  disabled={busy}
                  onClick={onJumpToLatest}
                >
                  Latest
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-starred-only"
                  data-active={showStarredOnly ? "true" : "false"}
                  disabled={busy}
                  onClick={() => setShowStarredOnly((value) => !value)}
                >
                  {showStarredOnly ? "Show all" : "Starred only"}
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-export-starred"
                  disabled={busy}
                  onClick={onExportStarred}
                >
                  Export starred
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-clear-stars"
                  disabled={busy || starredIds.length === 0}
                  onClick={onClearAllStars}
                >
                  Clear stars ({starredIds.length})
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-relative-time"
                  data-active={relativeTimestamps ? "true" : "false"}
                  disabled={busy}
                  onClick={() => setRelativeTimestamps((value) => !value)}
                >
                  {relativeTimestamps ? "Clock time" : "Relative time"}
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-thread-refresh"
                  disabled={busy}
                  onClick={() => {
                    void refreshThread(activeGroup.id);
                  }}
                >
                  Refresh thread
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="groups-clear-thread"
                  disabled={busy}
                  onClick={() => {
                    setLeaveConfirm(false);
                    setClearThreadConfirm(true);
                  }}
                >
                  Clear thread
                </Button>

              </div>
                </>
              ) : null}
              <RemasterConfirmDialog
                isOpen={Boolean(clearThreadConfirm && activeGroup)}
                onClose={() => setClearThreadConfirm(false)}
                onConfirm={onConfirmClearThread}
                title="Clear local thread?"
                description={
                  activeGroup
                    ? `Removes messages in “${activeGroup.name}” on this device only. Multiparty wipe Pass not claimed · peers are not notified.`
                    : "Removes messages on this device only."
                }
                confirmLabel="Confirm clear"
                cancelLabel="Cancel"
                variant="danger"
                isLoading={busy}
                contentTestId="groups-clear-thread-confirm"
                titleTestId="groups-clear-thread-confirm-title"
                descriptionTestId="groups-clear-thread-confirm-body"
                confirmTestId="groups-clear-thread-confirm-yes"
                cancelTestId="groups-clear-thread-confirm-no"
              />
              <RemasterConfirmDialog
                isOpen={Boolean(leaveConfirm && activeGroup)}
                onClose={() => setLeaveConfirm(false)}
                onConfirm={onConfirmLeave}
                title="Leave this room on this device?"
                description={
                  activeGroup
                    ? `Removes “${activeGroup.name}” from this device’s joined list and local roster. Multiparty leave Pass not claimed · peers are not notified · Soft L3 invent not claimed.`
                    : "Removes this room from this device’s joined list."
                }
                confirmLabel="Confirm leave"
                cancelLabel="Cancel"
                variant="danger"
                isLoading={busy}
                contentTestId="groups-leave-confirm"
                titleTestId="groups-leave-confirm-title"
                descriptionTestId="groups-leave-confirm-body"
                confirmTestId="groups-leave-confirm-yes"
                cancelTestId="groups-leave-confirm-no"
              >
                <p
                  className="muted"
                  data-testid="groups-leave-confirm-honesty"
                  data-lab-soak-panel="true"
                  data-obscur-visual="ga9b cfd1"
                >
                  Device-local leave only · ≠ live peer notify Pass
                </p>
              </RemasterConfirmDialog>
              {threadError ? (
                <div className="auth-actions">
                  <p className="muted" role="alert" data-testid="groups-thread-error">
                    {threadError}
                  </p>

                </div>
              ) : null}
              {activeGroupId && !strangerFace ? (
                <>
                  <p className="muted" data-testid="groups-thread-list-count">
                    Messages: {visibleMessages.length}
                    {" · local thread · multiparty sync Pass invent not claimed"}
                  </p>
                  </>
              ) : null}
              {/* Soak/CDP refresh · stranger face hides lab chrome · Soft invent false. */}
              {activeGroup && strangerFace ? (
                <button
                  type="button"
                  className="sr-only"
                  data-testid="groups-thread-refresh"
                  disabled={busy}
                  onClick={() => {
                    void refreshThread(activeGroup.id);
                  }}
                >
                  Refresh thread
                </button>
              ) : null}
              {visibleMessages.length > 0 ? (
                <div className="groups-thread-shell">
                <div
                  ref={threadScrollRef}
                  className="groups-thread-scroll"
                  data-testid="groups-thread-scroll"
                  onScroll={onThreadScroll}
                >
                <ul data-testid="groups-thread-list">

                  {groupThreadChromeItems.map((item) => {
                    if (item.kind === "day") {
                      return (
                        <li key={item.key} className="groups-thread-day-item">
                          <ThreadDaySeparatorSurface label={item.label} />
                        </li>
                      );
                    }
                    if (item.kind === "unread") {
                      return (
                        <li key={item.key} className="groups-thread-unread-item">
                          <UnreadDividerSurface label="New messages" sticky />
                        </li>
                      );
                    }
                    const message = item.message;
                    const expanded = expandedMessageIds.includes(message.eventId);
                    const collapsible = shouldCollapseLongMessage(message.plaintext);
                    const displayBody = collapseLongMessageBody(message.plaintext, expanded);
                    return (
                    <li
                      key={item.key}
                      data-testid="groups-thread-message"
                      data-event-id={message.eventId}
                      data-collapsed={collapsible && !expanded ? "true" : "false"}
                      data-highlighted={highlightEventId === message.eventId ? "true" : "false"}
                      className={highlightEventId === message.eventId
                        ? "groups-thread-message-highlighted"
                        : undefined}
                    >

                      <span className="muted" data-testid="groups-thread-sender">{message.senderPubkey.slice(0, 12)}</span>
                      {" · "}
                      <span
                        className="muted"
                        data-testid="groups-thread-timestamp"
                        data-mode={relativeTimestamps ? "relative" : "clock"}
                      >

                        <span data-testid="groups-thread-timestamp-text">
                          {formatMessageTimestamp(
                            message.createdAtUnixMs,
                            relativeTimestamps ? "relative" : "clock",
                          )}
                        </span>
                        </span>
                      {" · "}
                      <MessageBodyLinksSurface
                        body={displayBody}
                        testId="groups-thread-body"
                        className="inline"
                      />
                      {collapsible ? (
                        <>
                          {" · "}
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="groups-thread-body-expand"
                            data-event-id={message.eventId}
                            data-expanded={expanded ? "true" : "false"}
                            disabled={busy}
                            onClick={() => {
                              setExpandedMessageIds((current) => (
                                expanded
                                  ? current.filter((id) => id !== message.eventId)
                                  : [...current, message.eventId]
                              ));
                            }}
                          >
                            {expanded ? "Less" : "More"}
                          </Button>

                        </>
                      ) : null}
                      {" · "}
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="groups-thread-reply-cue"
                        disabled={busy}
                        onClick={() => {
                          setReplyCue({
                            messageId: message.eventId,
                            body: message.plaintext,
                          });
                          setStatus(
                            "Reply cue set locally · Soft L3 invent not claimed · ≠ multiparty reply Pass",
                          );
                        }}
                      >
                        Reply
                      </Button>

                      {" · "}
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="groups-thread-star-toggle"
                        data-starred={isMessageStarred(draftProfileId, message.eventId) ? "true" : "false"}
                        disabled={busy}
                        onClick={() => {
                          const nextStarred = !isMessageStarred(draftProfileId, message.eventId);
                          const next = setMessageStarred(
                            draftProfileId,
                            message.eventId,
                            nextStarred,
                          );
                          setStarredIds(next);
                          setStatus(
                            nextStarred
                              ? "Starred locally · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ Continuity invent"
                              : "Unstarred · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ Continuity invent",
                          );
                        }}
                      >
                        {isMessageStarred(draftProfileId, message.eventId) ? "Unstar" : "Star"}
                      </Button>

                      {" · "}

                      {" · "}
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="groups-thread-delete-local"
                        disabled={busy}
                        onClick={() => {
                          onDeleteLocalMessage(message.eventId);
                        }}
                      >
                        Delete local
                      </Button>

                    </li>
                    );
                  })}
                  <li
                    ref={threadEndRef}
                    data-testid="groups-thread-end"
                    aria-hidden
                  />

                </ul>
                </div>
                {!nearThreadBottom ? (
                  <div className="groups-thread-jump-chips">
                    <JumpToLatestSurface
                      onJump={onJumpToLatest}
                      disabled={busy}
                    />
                  </div>
                ) : null}
                </div>
              ) : (
                <div data-testid="groups-thread-empty">
                  <EmptyThreadView
                    variant={showStarredOnly ? "filter-empty" : "empty-thread"}
                    demoFace={strangerFace}
                    onFocusComposer={() => {
                      const el = document.querySelector<HTMLTextAreaElement>(
                        '[data-testid="composer-draft"]',
                      );
                      el?.focus();
                    }}
                    onClearFilter={showStarredOnly
                      ? () => setShowStarredOnly(false)
                      : undefined}
                  />
                </div>
              )}
              {!strangerFace ? (
              <div className="auth-field" data-testid="groups-thread-note-panel">

                <Label htmlFor="groups-thread-note" data-testid="groups-thread-note-label">Local note</Label>

                <Input
                  id="groups-thread-note"
                  data-testid="groups-thread-note"
                  value={threadNoteDraft}
                  onChange={(event) => setThreadNoteDraft(event.target.value)}
                  placeholder="Sticky note on this device…"
                  disabled={busy}
                  spellCheck={false}
                />
                <span className="sr-only" data-testid="groups-thread-note-placeholder">Sticky note on this device…</span>
                <div className="auth-actions">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-thread-note-save"
                    disabled={busy}
                    onClick={onSaveThreadNote}
                  >
                    Save note
                  </Button>

                </div>
              </div>
              ) : null}
              <div data-testid="groups-thread-composer">
                <ComposerDock>
                  <ComposerView
                    draft={draft}
                    onDraftChange={(value) => {
                      setDraft(value);
                      if (activeGroupId) {
                        // F1d — ports-first draft persist · ≠ draft sync Pass.
                        const groupId = activeGroupId;
                        void persistGroupComposerDraftViaPorts(
                          props.joinedGroupsPorts,
                          draftProfileId,
                          groupId,
                          value,
                        ).then(() => {
                          setDraftScopeIds((prev) => {
                            const has = prev.includes(groupId);
                            if (value.trim()) {
                              return has ? prev : [...prev, groupId];
                            }
                            return has ? prev.filter((id) => id !== groupId) : prev;
                          });
                        }).catch(() => undefined);
                      }
                    }}
                    onSend={onSend}
                    disabled={!activeGroupId}
                    busy={busy}
                    placeholder={HUMAN_FIRST_HFR8_COMPOSER_PLACEHOLDER}
                    statusLine={status}
                    onStatusLineChange={setStatus}
                    replyCue={replyCue
                      ? {
                        messageId: replyCue.messageId,
                        snippet: truncateReplySnippet(replyCue.body),
                      }
                      : null}
                    onClearReplyCue={() => {
                      setReplyCue(null);
                      setStatus(
                        "Reply cue cleared · Soft L3 invent not claimed · ≠ multiparty reply Pass",
                      );
                    }}
                    onInsertEmoji={(emoji) => {
                      setDraft((current) => insertComposerQuickEmoji({
                        draft: current,
                        emoji,
                      }));
                    }}
                    savedDraft={Boolean(
                      activeGroupId && draftScopeIds.includes(activeGroupId) && draft.trim(),
                    )}
                    onClearSavedDraft={activeGroupId
                      ? () => {
                        const groupId = activeGroupId;
                        void clearGroupComposerDraftViaPorts(
                          props.joinedGroupsPorts,
                          draftProfileId,
                          groupId,
                        );
                        setDraft("");
                        setDraftScopeIds((prev) => prev.filter((id) => id !== groupId));
                      }
                      : undefined}
                  />
                </ComposerDock>
                <span className="sr-only" data-testid="groups-thread-input">composer-draft</span>
                <span className="sr-only" data-testid="groups-thread-send">composer-send</span>
                <span className="sr-only" data-testid="groups-thread-input-placeholder">
                  {HUMAN_FIRST_HFR8_COMPOSER_PLACEHOLDER}
                </span>
              </div>

              {!strangerFace ? (
              <GroupsMembershipPanel
                members={members}
                visibleMembers={visibleMembers}
                membersFilter={membersFilter}
                invitePubkey={invitePubkey}
                busy={busy}
                membersError={membersError}
                onMembersFilterChange={setMembersFilter}
                onClearMembersFilter={() => setMembersFilter("")}
                onInvitePubkeyChange={setInvitePubkey}
                onRefreshMembers={() => {
                  void refreshMembers(activeGroup.id);
                }}
                onInvite={onInvite}
                onRemoveMember={onRemoveMember}
              />
              ) : null}
              {!strangerFace ? (
              <aside
                className="groups-conference-lab"
                data-testid="groups-conference-lab"
                data-lab-soak-panel="true"
                data-ga9-pass-bar="false"
                data-obscur-visual="ga9b"
              >
                <h3 data-testid="groups-conference-lab-title">Conference (lab)</h3>
                <p className="muted" data-testid="groups-conference-lab-honesty">
                  Lab soak only · SFU video Pass not claimed · ≠ multiparty sync Pass · outside GA9 membership Pass bar
                </p>
                <div className="auth-actions">
                  <Button
                    type="button"
                    size="sm"
                    data-testid="groups-start-voice-conference"
                    disabled={busy || members.length < 2}
                    onClick={onStartVoiceConference}
                  >
                    Start voice conference
                  </Button>

                  {showConferenceLabControls ? (
                  <>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-end-voice-conference"
                    disabled={busy}
                    onClick={onEndVoiceConference}
                  >
                    End conference (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-restart-voice-conference"
                    disabled={busy || !activeGroupId || members.length < 2}
                    onClick={onRestartVoiceConferenceAfterEnd}
                  >
                    Restart conference after end (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-leave-conference-member"
                    disabled={busy}
                    onClick={onLeaveConferenceMember}
                  >
                    Leave conference member (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-join-conference-member"
                    disabled={busy || members.length < 1}
                    onClick={onJoinConferenceMember}
                  >
                    Join conference member (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-leave-rejoin-conference-member"
                    disabled={busy}
                    onClick={onLeaveRejoinConferenceMember}
                  >
                    Leave→rejoin conference member (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-full-refuse"
                    disabled={busy || !activeGroupId || members.length < 4}
                    onClick={onProveConferenceFullRefuse}
                  >
                    Prove conference full refuse (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-ended-refuse"
                    disabled={busy || !activeGroupId || members.length < 2}
                    onClick={onProveConferenceEndedRefuse}
                  >
                    Prove conference ended refuse (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-last-leave-end"
                    disabled={busy || !activeGroupId || members.length < 2}
                    onClick={onProveConferenceLastLeaveEnd}
                  >
                    Prove last leave ends conference (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 2}
                    onClick={onProveConferenceRestartAfterLastLeave}
                  >
                    Prove restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-leave-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 3}
                    onClick={onProveConferenceLeaveAfterRestartAfterLastLeave}
                  >
                    Prove leave after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-join-after-leave-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 3}
                    onClick={onProveConferenceJoinAfterLeaveAfterRestartAfterLastLeave}
                  >
                    Prove join after leave after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-leave-rejoin-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 3}
                    onClick={onProveConferenceLeaveRejoinAfterRestartAfterLastLeave}
                  >
                    Prove leave→rejoin after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-full-refuse-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 4}
                    onClick={onProveConferenceFullRefuseAfterRestartAfterLastLeave}
                  >
                    Prove full refuse after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-ended-refuse-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 2}
                    onClick={onProveConferenceEndedRefuseAfterRestartAfterLastLeave}
                  >
                    Prove ended refuse after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-last-leave-end-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 2}
                    onClick={onProveConferenceLastLeaveEndAfterRestartAfterLastLeave}
                  >
                    Prove last-leave end after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-restart-after-last-leave-end-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 2}
                    onClick={onProveConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave}
                  >
                    Prove restart after last-leave end after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-leave-after-restart-after-last-leave-end-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 3}
                    onClick={onProveConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave}
                  >
                    Prove leave after restart after last-leave end after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-join-after-leave-after-restart-after-last-leave-end-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 3}
                    onClick={onProveConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave}
                  >
                    Prove join after leave after restart after last-leave end after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-leave-rejoin-after-restart-after-last-leave-end-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 3}
                    onClick={onProveConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave}
                  >
                    Prove leave→rejoin after restart after last-leave end after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-full-refuse-after-restart-after-last-leave-end-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 4}
                    onClick={onProveConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave}
                  >
                    Prove full refuse after restart after last-leave end after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-ended-refuse-after-restart-after-last-leave-end-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 2}
                    onClick={onProveConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave}
                  >
                    Prove ended refuse after restart after last-leave end after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-last-leave-end-after-restart-after-last-leave-end-after-restart-after-last-leave"
                    disabled={busy || !activeGroupId || members.length < 2}
                    onClick={onProveConferenceLastLeaveEndAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave}
                  >
                    Prove last-leave end after restart after last-leave end after restart after last leave (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-multiparty-peer-visibility"
                    disabled={busy || !props.multipartyWire || !activeGroupId}
                    onClick={onProveMultipartyPeerVisibility}
                  >
                    Prove peer visibility (lab)
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="groups-prove-conference-roster"
                    disabled={busy || !activeGroupId || members.length < 2}
                    onClick={onProveConferenceRoster}
                  >
                    Prove conference roster (lab)
                  </Button>
                  </>
                  ) : null}

                </div>
              </aside>
              ) : null}

            </div>
          ) : null}
        </>
      ) : null}

      {activeGroup && props.joinedGroupsPorts ? (
        <>
          <CommunityManageDoor
            key={communityManageSectionParticipants ? "participants" : "general"}
            open={communityManageOpen}
            group={activeGroup}
            renameName={renameName}
            onRenameNameChange={setRenameName}
            onRename={onRename}
            busy={busy}
            initialSection={communityManageSectionParticipants ? "participants" : "general"}
            membership={{
              members,
              visibleMembers,
              membersFilter,
              invitePubkey,
              busy,
              membersError,
              onMembersFilterChange: setMembersFilter,
              onClearMembersFilter: () => setMembersFilter(""),
              onInvitePubkeyChange: setInvitePubkey,
              onRefreshMembers: () => {
                void refreshMembers(activeGroup.id);
              },
              onInvite,
              onRemoveMember,
            }}
            notificationsEnabled={!isGroupMuted(draftProfileId, activeGroup.id)}
            onNotificationsChange={(enabled) => {
              const next = setGroupMuted(draftProfileId, activeGroup.id, !enabled);
              setMutedIds(next);
              setStatus(
                enabled
                  ? `Notifications on for “${activeGroup.name}” · push delivery Pass not claimed · Soft L3 invent not claimed`
                  : `Notifications off for “${activeGroup.name}” · muted locally · push delivery Pass not claimed`,
              );
            }}
            onShareInvite={onCommunityShareInvite}
            onExportBackup={onCommunityExportBackup}
            onPurgeLocal={onCommunityPurgeLocal}
            onClose={() => setCommunityManageOpen(false)}
            onOpenLeave={() => setCommunityFace("leave")}
          />
          <CommunityInviteConnectionsDialog
            open={communityInviteOpen}
            groupId={activeGroup.id}
            groupName={activeGroup.name}
            groupsPorts={props.joinedGroupsPorts}
            trustPorts={props.trustPorts}
            demoFace={strangerFace}
            onClose={() => setCommunityInviteOpen(false)}
            onInvited={(message) => {
              setStatus(message);
              void refreshMembers(activeGroup.id);
            }}
          />
        </>
      ) : null}

      {status ? (
        <div className="auth-actions">
          <p className="pt-status" data-testid="groups-create-status">{status}</p>

        </div>
      ) : null}

      {props.onOpenTrust && sortedJoined.length > 0 ? (
        <div className="groups-footer-actions auth-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="groups-open-trust"
            onClick={props.onOpenTrust}
          >
            Open Trust contacts
          </Button>
        </div>
      ) : null}

      <footer
        className="groups-honesty-footer"
        data-testid="groups-honesty-footer"
        data-lab-soak-panel="true"
      >
        Soft L3 Fixed not claimed · multiparty sync Pass not claimed · ≠ PWA community dump ·
        ≠ mediocre Nostr groups · Tor Verified not claimed · crowdfunded E2EE replica ≠ core ·
        free DC Pass invent false
      </footer>
      </div>
      </section>
  );
}
