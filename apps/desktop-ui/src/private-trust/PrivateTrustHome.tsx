import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import {
  isPrivateTrustComposeFace,
  privateTrustComposeTransportCopy,
  type PrivateTrustProtocolId,
} from "@obscur/private-trust-engine";
import type { ContinuityPorts } from "../continuity/ports";
import { LAB_AUTH_DOOR_DEFAULTS } from "../auth/lab-device-unlock-port";
import {
  type JoinedGroupsPorts,
  type RemasterMultipartyWire,
} from "../groups";
import { ProductDoors, type ProductDoorId } from "../product/ProductDoors";
import type { QuarantineItem, QuarantinePorts } from "../quarantine";
import { REMASTER_SHELL_HONESTY } from "../remaster-honesty-copy";
import type { ConfiguredRelayUrlsPorts } from "../settings/configured-relay-urls-ports";
import type { DmTombstonesPorts } from "../settings/dm-tombstones-ports";
import type { DrSessionMetaPorts } from "../settings/dr-session-meta-ports";
import type { OutboxDuePorts } from "../settings/outbox-due-ports";
import type { ProductSignalsPorts } from "../product-signals";
import type { ProfileWipePorts } from "../settings/profile-wipe-ports";
import type { RelayCheckpointsPorts } from "../settings/relay-checkpoints-ports";
import { REMASTER_OPEN_GROUPS_DOOR_EVENT } from "../groups/open-groups-door-event";
import { REMASTER_OPEN_PROFILES_MANAGE_EVENT } from "../profiles/open-profiles-manage-event";
import { REMASTER_OPEN_SETTINGS_SECTION_EVENT } from "../settings/open-settings-section-event";
import { REMASTER_OPEN_FILES_DOOR_EVENT } from "../storage/open-files-door-event";
import { REMASTER_OPEN_CONTINUITY_DOOR_EVENT } from "../continuity/open-continuity-door-event";
import { REMASTER_OPEN_TRUST_DOOR_EVENT } from "../trust/open-trust-door-event";
import {
  isViteSettingsCompactUi,
  readViteSettingsResidue,
  viteSettingsDisplayName,
  VITE_SETTINGS_RESIDUE_CHANGED_EVENT,
} from "../settings/vite-settings-residue";
import {
  indexDmThreadIntoLabSearch,
} from "../search/lab-message-search-live-index";
import type { MessageSearchHit, MessageSearchPorts } from "../search/message-search-ports";
import type { VaultMediaIndexPorts } from "../storage";
import { applyLocalMessageEdits } from "./local-message-edits";

/** LH1 — door panels load on demand · auth/messenger shell stays lighter. */
const ContinuityDoor = lazy(async () => {
  const mod = await import("../continuity/ContinuityDoor");
  return { default: mod.ContinuityDoor };
});
const GroupsDoor = lazy(async () => {
  const mod = await import("../groups/GroupsDoor");
  return { default: mod.GroupsDoor };
});
const SettingsDoor = lazy(async () => {
  const mod = await import("../settings/SettingsDoor");
  return { default: mod.SettingsDoor };
});
const MessageSearchPanel = lazy(async () => {
  const mod = await import("../search/MessageSearchPanel");
  return { default: mod.MessageSearchPanel };
});
const StorageDoor = lazy(async () => {
  const mod = await import("../storage/StorageDoor");
  return { default: mod.StorageDoor };
});
const TrustDoor = lazy(async () => {
  const mod = await import("../trust/TrustDoor");
  return { default: mod.TrustDoor };
});
const PrivateHomeSessionDoor = lazy(async () => {
  const mod = await import("./PrivateHomeSessionDoor");
  return { default: mod.PrivateHomeSessionDoor };
});
/** PTH1 — defer quarantine + voice chrome off the messenger shell chunk. */
const QuarantinePanel = lazy(async () => {
  const mod = await import("../quarantine/QuarantinePanel");
  return { default: mod.QuarantinePanel };
});
const VoiceDock = lazy(async () => {
  const mod = await import("../voice/VoiceDock");
  return { default: mod.VoiceDock };
});

const DoorSuspenseFallback = (
  <div className="product-door-suspense muted" data-testid="product-door-suspense" data-obscur-visual="lh1">
    Loading door…
  </div>
);
const PthSuspenseFallback = (
  <div className="pth-panel-suspense muted" data-testid="pth-panel-suspense" data-obscur-visual="pth1">
    Loading…
  </div>
);
import {
  ingestInboundVoiceSignalsFromMessages,
  shouldHideVoiceSignalBody,
  readPreferredDialType,
  writePreferredDialType,
  type CallRecordsPorts,
  type VoiceCallStatus,
  type VoiceCallType,
  type VoicePorts,
} from "../voice";
import {
  isTrustHomeListState,
  normalizePeerPubkey,
  shortPeerLabel,
  type TrustPorts,
} from "../trust/ports";
import {
  ComposerDock,
  ConversationListActiveScopeSummarySurface,
  ConversationListScopeBar,
  ConversationListSectionHeader,
  ConversationRowSurface,
  MessageBubbleSurface,
  PresenceLabelSurface,
  ResponsiveShellFrame,
  SidebarListChromeView,
  ThreadArchivedBannerSurface,
  ThreadChromeSeparatorView,
  ThreadColumnFrame,
  ThreadHeaderBar,
  ThreadJumpChipStack,
  ThreadMarkedUnreadBannerSurface,
  ThreadMutedBannerSurface,
  ThreadPinnedBannerSurface,
  TypingIndicatorSurface,
  JumpToFirstUnreadSurface,
  JumpToLatestSurface,
  UnreadDividerSurface,
  mapPrivateTrustRowToConversationViewProps,
  type SidebarListChromeTab,
} from "../donor";
import {
  buildThreadChromeItems,
  ComposerView,
  EmptyThreadView,
  findFirstUnreadMessageId,
  formatMessageTimestamp,
  isNearThreadBottom,
  MessengerShellLayout,
  partitionConversationListSections,
  resolveNarrowMessengerPane,
  resolveNarrowThreadTitle,
  formatComposerRelayStatusLabel,
  formatLastSeenLabel,
  formatTypingIndicatorLabel,
  insertComposerQuickEmoji,
  scrollMessageIntoView,
  formatThreadArchivedBannerLabel,
  formatThreadMarkedUnreadBannerLabel,
  formatThreadMutedBannerLabel,
  formatThreadPinnedBannerLabel,
  buildConversationListScopeChips,
  formatConversationListActiveScopeSummary,
  ProductStatusStrip,
  useNarrowMessengerBackNavigation,
  useNarrowViewport,
} from "./chrome/product-shell";
import {
  isTypingTarget,
  stepConversationSelection,
} from "./chrome/step-conversation-selection";
import {
  fetchPeerCasBlobIntoQuarantine,
  type CasBlobTransport,
} from "./cas-blob-ports";
import type { RemasterFileTransferWire } from "./remaster-file-transfer-wire";
import {
  clearAllComposerDraftsViaPorts,
  clearComposerDraftViaPorts,
  listComposerDraftIdsViaPorts,
  loadComposerDraftViaPorts,
  persistComposerDraftViaPorts,
} from "./composer-draft-ports";
import { listComposerDraftIds } from "./composer-drafts";
import { copyMessagePlaintext } from "./copy-message-plaintext";
import {
  downloadThreadPlaintext,
  formatThreadPlaintext,
} from "./export-thread-plaintext";
import {
  clearAllArchivedConversations,
  isConversationArchived,
  listArchivedConversations,
  setConversationArchived,
} from "./conversation-archives";
import {
  compareConversationListRows,
  conversationListSortLabel,
  nextConversationListSort,
  type ConversationListSort,
} from "./conversation-list-sort";
import {
  clearAllStarredMessages,
  isMessageStarred,
  listStarredMessages,
  setMessageStarred,
} from "./message-stars";
import {
  listMessageReactionsStore,
  toggleMessageReaction,
  type MessageReactionsStore,
} from "./message-reactions";
import type { MessageReactionEmoji } from "./chrome/message-reaction-emoji";
import {
  formatReplyQuotedPlaintext,
  truncateReplySnippet,
  type ReplyQuoteCue,
} from "./reply-quote-cue";
import {
  clearAllThreadNotes,
  clearThreadNote,
  listThreadNoteScopeIds,
  readThreadNote,
  writeThreadNote,
} from "./thread-notes";
import {
  clearAllMutedConversations,
  isConversationMuted,
  listMutedConversations,
  setConversationMuted,
} from "./conversation-mutes";
import {
  clearAllPinnedConversations,
  isConversationPinned,
  listPinnedConversations,
  setConversationPinned,
} from "./conversation-pins";
import {
  conversationHasUnread,
  conversationUnreadBadgeCount,
} from "./conversation-has-unread";
import {
  clearAllUnreadConversations,
  isConversationUnread,
  setConversationUnread,
} from "./conversation-unread";
import { applyInboundEnvelopesAndRefresh } from "./apply-inbound-envelopes-and-refresh";
import { mergeOlderThreadMessages } from "./merge-older-thread-messages";
import { mergePrivateTrustHomeList } from "./merge-private-trust-home-list";
import { S1_THREAD_PAGE_LIMIT, S1_VISUAL_STAMP } from "./s1-dm-budgets";
import type {
  PrivateTrustConversationRow,
  PrivateTrustHomePorts,
  PrivateTrustMessageRow,
} from "./ports";
import { refreshUnreadIds } from "./refresh-unread-ids";

/** MP1 — product protocol chips · Matrix remaster face (cleartext HS · ≠ Olm). */
const PROTOCOL_CHIPS: ReadonlyArray<Readonly<{ id: PrivateTrustProtocolId; label: string }>> = [
  { id: "private_dc", label: "Private DC" },
  { id: "nostr", label: "Obscur-Nostr" },
  { id: "matrix", label: "Matrix" },
];

export type PrivateTrustHomeProps = Readonly<{
  ports: PrivateTrustHomePorts;
  trustPorts?: TrustPorts;
  continuityPorts?: ContinuityPorts;
  /** M1d — quarantine attach/preview/consent ports. */
  quarantinePorts?: QuarantinePorts;
  /**
   * G4 peer CAS — injectable blob transport for Fetch on missing pointers.
   * Omit ⇒ Fetch chip hidden (pointer-only). ≠ invent DHT swarm.
   */
  casBlobTransport?: CasBlobTransport;
  /** R3 — 1:1 voice (lab or webrtc wrap). */
  voicePorts?: VoicePorts;
  /** R13b — read-only joined groups (kernel listGroups). */
  joinedGroupsPorts?: JoinedGroupsPorts;
  /** R5m — remaster multiparty wire for Groups honesty panel. */
  multipartyWire?: RemasterMultipartyWire;
  /** G4-core — remaster file-transfer wire for Files honesty panel. */
  fileTransferWire?: RemasterFileTransferWire;
  /** U-demo — remaster stranger demo face. */
  demoFace?: boolean;
  /** R21 — read-only kernel configured relay URLs. */
  configuredRelayUrlsPorts?: ConfiguredRelayUrlsPorts;
  /** R22 — read-only kernel relay checkpoints. */
  relayCheckpointsPorts?: RelayCheckpointsPorts;
  /** R23 — read-only kernel vault media index. */
  vaultMediaIndexPorts?: VaultMediaIndexPorts;
  /** R24 — read-only kernel call records. */
  callRecordsPorts?: CallRecordsPorts;
  /** R25 — read-only kernel message search. */
  messageSearchPorts?: MessageSearchPorts;
  /** R26 — kernel profile local wipe. */
  profileWipePorts?: ProfileWipePorts;
  /** B5w — typing · presence · peer wipe · delivered · push (local · ≠ sync Pass). */
  productSignalsPorts?: ProductSignalsPorts;
  /** R27 — read-only kernel DM tombstones. */
  dmTombstonesPorts?: DmTombstonesPorts;
  /** R28 — read-only kernel outbox due queue. */
  outboxDuePorts?: OutboxDuePorts;
  /** R29 — read-only kernel DR session meta (no blob). */
  drSessionMetaPorts?: DrSessionMetaPorts;
  profileId?: string;
  /** M1a — shown on Trust door (copyable). */
  selfPubkey?: string;
  onLock?: () => void;
}>;

export function PrivateTrustHome(props: PrivateTrustHomeProps) {
  const [protocolId, setProtocolId] = useState<PrivateTrustProtocolId>(() => (
    props.ports.resolveProtocolId()
  ));
  const [conversations, setConversations] = useState<ReadonlyArray<PrivateTrustConversationRow>>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [thread, setThread] = useState<ReadonlyArray<PrivateTrustMessageRow>>([]);
  const [draft, setDraft] = useState("");
  /** F1b — device-local edit mode · ≠ edit sync Pass. */
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [statusLine, setStatusLine] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  /** R1 — chats primary; null door = chats surface. */
  const [activeDoor, setActiveDoor] = useState<ProductDoorId | null>(null);
  /** PD1–PD6 — Settings / Groups / Files / Trust / Continuity door deep-links. */
  useEffect(() => {
    const onOpenSettings = (): void => {
      setActiveDoor("settings");
    };
    const onOpenGroups = (): void => {
      setActiveDoor("groups");
    };
    const onOpenFiles = (): void => {
      setActiveDoor("files");
    };
    const onOpenTrust = (): void => {
      setActiveDoor("trust");
    };
    const onOpenContinuity = (): void => {
      setActiveDoor("continuity");
    };
    if (typeof window === "undefined") {
      return;
    }
    window.addEventListener(REMASTER_OPEN_PROFILES_MANAGE_EVENT, onOpenSettings);
    window.addEventListener(REMASTER_OPEN_SETTINGS_SECTION_EVENT, onOpenSettings);
    window.addEventListener(REMASTER_OPEN_GROUPS_DOOR_EVENT, onOpenGroups);
    window.addEventListener(REMASTER_OPEN_FILES_DOOR_EVENT, onOpenFiles);
    window.addEventListener(REMASTER_OPEN_TRUST_DOOR_EVENT, onOpenTrust);
    window.addEventListener(REMASTER_OPEN_CONTINUITY_DOOR_EVENT, onOpenContinuity);
    return () => {
      window.removeEventListener(REMASTER_OPEN_PROFILES_MANAGE_EVENT, onOpenSettings);
      window.removeEventListener(REMASTER_OPEN_SETTINGS_SECTION_EVENT, onOpenSettings);
      window.removeEventListener(REMASTER_OPEN_GROUPS_DOOR_EVENT, onOpenGroups);
      window.removeEventListener(REMASTER_OPEN_FILES_DOOR_EVENT, onOpenFiles);
      window.removeEventListener(REMASTER_OPEN_TRUST_DOOR_EVENT, onOpenTrust);
      window.removeEventListener(REMASTER_OPEN_CONTINUITY_DOOR_EVENT, onOpenContinuity);
    };
  }, []);
  /** R65 — pending Groups room from search open hit. */
  const [pendingOpenGroupId, setPendingOpenGroupId] = useState<string | null>(null);
  const [pendingGroupHighlightEventId, setPendingGroupHighlightEventId] = useState<string | null>(null);
  const [listFilter, setListFilter] = useState("");
  /** U1 — donor sidebar tab (props-only chrome · ≠ Soft L3 invent). */
  const [sidebarListTab, setSidebarListTab] = useState<SidebarListChromeTab>("chats");
  const [quarantineItems, setQuarantineItems] = useState<ReadonlyArray<QuarantineItem>>([]);
  /** Content hashes present in local quarantine (for CAS Fetch chip). */
  const [localCasIds, setLocalCasIds] = useState<ReadonlySet<string>>(() => new Set());
  const [fetchingCasId, setFetchingCasId] = useState<string | null>(null);
  const [voiceStatus, setVoiceStatus] = useState<VoiceCallStatus | null>(null);
  const [clearHistoryConfirm, setClearHistoryConfirm] = useState(false);
  const settingsProfileId = props.profileId ?? LAB_AUTH_DOOR_DEFAULTS.profileId;
  const [preferredDial, setPreferredDial] = useState<VoiceCallType>(() => (
    readPreferredDialType(settingsProfileId)
  ));
  const [pinnedIds, setPinnedIds] = useState<ReadonlyArray<string>>(() => (
    listPinnedConversations(settingsProfileId)
  ));
  const [mutedIds, setMutedIds] = useState<ReadonlyArray<string>>(() => (
    listMutedConversations(settingsProfileId)
  ));
  const [archivedIds, setArchivedIds] = useState<ReadonlyArray<string>>(() => (
    listArchivedConversations(settingsProfileId)
  ));
  // K56 — cold seed empty; refreshUnreadIds hydrates ports/local (subtract stale LS flash).
  const [unreadIds, setUnreadIds] = useState<ReadonlyArray<string>>([]);
  const [showArchived, setShowArchived] = useState(false);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [showMutedOnly, setShowMutedOnly] = useState(false);
  const [hideMuted, setHideMuted] = useState(false);
  const [showPinnedOnly, setShowPinnedOnly] = useState(false);
  const [showDraftsOnly, setShowDraftsOnly] = useState(false);
  const [showNotesOnly, setShowNotesOnly] = useState(false);
  const [listSort, setListSort] = useState<ConversationListSort>("newest");
  const [relativeTimestamps, setRelativeTimestamps] = useState(false);
  const [noteScopeIds, setNoteScopeIds] = useState<ReadonlyArray<string>>(() => (
    listThreadNoteScopeIds(settingsProfileId)
  ));
  const [draftScopeIds, setDraftScopeIds] = useState<ReadonlyArray<string>>(() => (
    listComposerDraftIds(settingsProfileId)
  ));
  const [replyCue, setReplyCue] = useState<ReplyQuoteCue | null>(null);
  const [starredIds, setStarredIds] = useState<ReadonlyArray<string>>(() => (
    listStarredMessages(settingsProfileId)
  ));
  const [showStarredOnly, setShowStarredOnly] = useState(false);
  const [threadNoteDraft, setThreadNoteDraft] = useState("");
  const [compactUi, setCompactUi] = useState(() => (
    isViteSettingsCompactUi(readViteSettingsResidue(settingsProfileId))
  ));
  const [displayName, setDisplayName] = useState(() => (
    viteSettingsDisplayName(readViteSettingsResidue(settingsProfileId))
  ));
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const threadEndRef = useRef<HTMLDivElement | null>(null);
  const threadScrollRef = useRef<HTMLDivElement | null>(null);
  const [nearThreadBottom, setNearThreadBottom] = useState(true);
  const [highlightMessageId, setHighlightMessageId] = useState<string | null>(null);
  /** U16 — presentational typing cue · ≠ typing sync Pass invent. */
  const [peerTypingLabel, setPeerTypingLabel] = useState<string | null>(null);
  /** U17 — presentational last-seen ms · ≠ presence sync Pass invent. */
  const [peerLastSeenAtMs, setPeerLastSeenAtMs] = useState<number | null>(null);
  /** U21 — staged composer attachments before quarantine flush · ≠ media upload Pass. */
  const [pendingAttachments, setPendingAttachments] = useState<ReadonlyArray<{
    id: string;
    file: File;
    previewUrl: string;
  }>>([]);
  /** U22 — configured relay count for composer cue · openCount stays unknown unless proven. */
  const [configuredRelayCount, setConfiguredRelayCount] = useState(0);
  /** U23 — device-local reaction residue · ≠ reaction sync Pass. */
  const [reactionStore, setReactionStore] = useState<MessageReactionsStore>(() => (
    listMessageReactionsStore(settingsProfileId)
  ));
  const [reactionPickerMessageId, setReactionPickerMessageId] = useState<string | null>(null);
  const composerDraftRef = useRef<HTMLTextAreaElement | null>(null);
  const draftConversationRef = useRef<string | null>(null);
  const chatsActive = activeDoor === null;
  const narrowViewport = useNarrowViewport();
  const narrowPane = resolveNarrowMessengerPane({
    narrow: narrowViewport,
    activeConversationId,
  });
  const backToConversationList = useCallback(() => {
    if (activeConversationId) {
      // F1c — ports-first draft persist · ≠ draft sync Pass.
      void persistComposerDraftViaPorts(
        props.productSignalsPorts,
        settingsProfileId,
        activeConversationId,
        draft,
      );
    }
    setClearHistoryConfirm(false);
    setReplyCue(null);
    setActiveConversationId(null);
  }, [activeConversationId, draft, settingsProfileId, props.productSignalsPorts]);

  useEffect(() => {
    const previousId = draftConversationRef.current;
    const previousDraft = draft;
    if (previousId && previousId !== activeConversationId) {
      void persistComposerDraftViaPorts(
        props.productSignalsPorts,
        settingsProfileId,
        previousId,
        previousDraft,
      );
    }
    draftConversationRef.current = activeConversationId;
    setReplyCue(null);
    setEditingMessageId(null);
    setShowStarredOnly(false);
    setPeerTypingLabel(null);
    setPeerLastSeenAtMs(null);
    setPendingAttachments((prev) => {
      for (const row of prev) {
        URL.revokeObjectURL(row.previewUrl);
      }
      return [];
    });
    if (!activeConversationId) {
      setDraft("");
      setThreadNoteDraft("");
      return;
    }
    // F1c — hydrate draft via ports · ≠ draft sync Pass.
    void loadComposerDraftViaPorts(
      props.productSignalsPorts,
      settingsProfileId,
      activeConversationId,
    ).then((text) => {
      setDraft(text);
    }).catch(() => {
      setDraft("");
    });
    // B5w — hydrate local presence residue · ≠ presence sync Pass.
    if (props.productSignalsPorts) {
      const conversationId = activeConversationId;
      void props.productSignalsPorts.getPresence(conversationId).then((ms) => {
        setPeerLastSeenAtMs(ms);
      }).catch(() => {
        setPeerLastSeenAtMs(null);
      });
      void props.productSignalsPorts.setPresence({
        peerOrConversationId: conversationId,
        lastSeenAtMs: Date.now(),
      }).catch(() => undefined);
    }
    setThreadNoteDraft(readThreadNote(settingsProfileId, activeConversationId));
    void listComposerDraftIdsViaPorts(props.productSignalsPorts, settingsProfileId)
      .then((ids) => {
        setDraftScopeIds(ids);
      })
      .catch(() => undefined);
    setNoteScopeIds(listThreadNoteScopeIds(settingsProfileId));
    // K44/K54 — open clears unread via home ports; local residue only when mark-read missing.
    const openedId = activeConversationId;
    void (async () => {
      try {
        if (props.ports.markConversationRead) {
          await props.ports.markConversationRead(openedId);
        } else if (isConversationUnread(settingsProfileId, openedId)) {
          setConversationUnread(settingsProfileId, openedId, false);
        }
      } catch {
        // Best-effort clear; refresh below re-reads ports/local.
      }
      await refreshUnreadIds(props.ports, settingsProfileId, setUnreadIds);
    })();
    // Only react to conversation / profile switches — not every draft keystroke.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional switch-only restore
  }, [activeConversationId, settingsProfileId, props.ports, props.productSignalsPorts]);

  const pendingAttachmentsRef = useRef(pendingAttachments);
  pendingAttachmentsRef.current = pendingAttachments;
  useEffect(() => () => {
    for (const row of pendingAttachmentsRef.current) {
      URL.revokeObjectURL(row.previewUrl);
    }
  }, []);

  useNarrowMessengerBackNavigation(
    narrowPane === "thread",
    backToConversationList,
  );

  useEffect(() => {
    const refreshSettingsChrome = () => {
      const residue = readViteSettingsResidue(settingsProfileId);
      setCompactUi(isViteSettingsCompactUi(residue));
      setDisplayName(viteSettingsDisplayName(residue));
      setPinnedIds(listPinnedConversations(settingsProfileId));
      setMutedIds(listMutedConversations(settingsProfileId));
      setArchivedIds(listArchivedConversations(settingsProfileId));
      void refreshUnreadIds(props.ports, settingsProfileId, setUnreadIds);
      setStarredIds(listStarredMessages(settingsProfileId));
      setReactionStore(listMessageReactionsStore(settingsProfileId));
      setNoteScopeIds(listThreadNoteScopeIds(settingsProfileId));
      void listComposerDraftIdsViaPorts(props.productSignalsPorts, settingsProfileId)
        .then((ids) => {
          setDraftScopeIds(ids);
        })
        .catch(() => undefined);
    };
    refreshSettingsChrome();
    const onResidueChanged = (event: Event) => {
      const detail = (event as CustomEvent<{ profileId?: string }>).detail;
      if (detail?.profileId && detail.profileId !== settingsProfileId) {
        return;
      }
      refreshSettingsChrome();
    };
    window.addEventListener(VITE_SETTINGS_RESIDUE_CHANGED_EVENT, onResidueChanged);
    window.addEventListener("storage", refreshSettingsChrome);
    return () => {
      window.removeEventListener(VITE_SETTINGS_RESIDUE_CHANGED_EVENT, onResidueChanged);
      window.removeEventListener("storage", refreshSettingsChrome);
    };
  }, [settingsProfileId, props.ports, props.productSignalsPorts]);

  const onTogglePin = () => {
    if (!activeConversationId) {
      return;
    }
    const nextPinned = !isConversationPinned(settingsProfileId, activeConversationId);
    const next = setConversationPinned(
      settingsProfileId,
      activeConversationId,
      nextPinned,
    );
    setPinnedIds(next);
    setStatusLine(
      nextPinned
        ? "Pinned locally · Soft L3 invent not claimed · ≠ Continuity invent"
        : "Unpinned · Soft L3 invent not claimed · ≠ Continuity invent",
    );
  };

  const onToggleMute = () => {
    if (!activeConversationId) {
      return;
    }
    const nextMuted = !isConversationMuted(settingsProfileId, activeConversationId);
    const next = setConversationMuted(
      settingsProfileId,
      activeConversationId,
      nextMuted,
    );
    setMutedIds(next);
    setStatusLine(
      nextMuted
        ? "Muted locally · Soft L3 invent not claimed · ≠ Continuity invent · ≠ push invent"
        : "Unmuted · Soft L3 invent not claimed · ≠ Continuity invent · ≠ push invent",
    );
  };

  const onToggleArchive = () => {
    if (!activeConversationId) {
      return;
    }
    const nextArchived = !isConversationArchived(settingsProfileId, activeConversationId);
    const next = setConversationArchived(
      settingsProfileId,
      activeConversationId,
      nextArchived,
    );
    setArchivedIds(next);
    setStatusLine(
      nextArchived
        ? "Archived locally · Soft L3 invent not claimed · ≠ Continuity invent · ≠ peer remote archive"
        : "Unarchived · Soft L3 invent not claimed · ≠ Continuity invent · ≠ peer remote archive",
    );
    if (nextArchived && !showArchived) {
      setClearHistoryConfirm(false);
      setActiveConversationId(null);
    }
  };

  const onToggleUnread = () => {
    if (!activeConversationId) {
      return;
    }
    const id = activeConversationId.trim().toLowerCase();
    const currentlyUnread = unreadIds.includes(id)
      || (
        !props.ports.listUnreadConversationIds
        && isConversationUnread(settingsProfileId, activeConversationId)
      );
    const nextUnread = !currentlyUnread;
    // Optimistic chrome; K54 — ports own persist when mark* present (no dual localStorage write).
    setUnreadIds((prev) => (
      nextUnread
        ? (prev.includes(id) ? prev : [id, ...prev])
        : prev.filter((row) => row !== id)
    ));
    void (async () => {
      try {
        if (nextUnread) {
          if (props.ports.markConversationUnread) {
            await props.ports.markConversationUnread(activeConversationId);
          } else {
            setConversationUnread(settingsProfileId, activeConversationId, true);
          }
        } else if (props.ports.markConversationRead) {
          await props.ports.markConversationRead(activeConversationId);
        } else {
          setConversationUnread(settingsProfileId, activeConversationId, false);
        }
      } catch {
        // Best-effort; refresh reconciles.
      }
      await refreshUnreadIds(props.ports, settingsProfileId, setUnreadIds);
    })();
    setStatusLine(
      nextUnread
        ? "Marked unread · Soft L3 invent not claimed · ≠ Continuity invent · ≠ push invent"
        : "Marked read · Soft L3 invent not claimed · ≠ Continuity invent · ≠ push invent",
    );
  };

  const privateTrustFace = isPrivateTrustComposeFace(protocolId);
  const transportCopy = useMemo(
    () => (privateTrustFace ? privateTrustComposeTransportCopy() : null),
    [privateTrustFace],
  );
  const composerTransportStatus = useMemo(() => {
    if (transportCopy) {
      return {
        label: transportCopy.label,
        detail: transportCopy.detail,
        tone: "online" as const,
      };
    }
    const relay = formatComposerRelayStatusLabel({
      configuredCount: configuredRelayCount,
      openCount: null,
    });
    return {
      label: relay.label,
      tone: relay.tone,
      detail: "Configured relay list · live open unknown · ≠ live mesh Pass",
    };
  }, [configuredRelayCount, transportCopy]);

  useEffect(() => {
    if (!props.configuredRelayUrlsPorts) {
      setConfiguredRelayCount(0);
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const rows = await props.configuredRelayUrlsPorts!.listConfigured();
        if (!cancelled) {
          setConfiguredRelayCount(rows.length);
        }
      } catch {
        if (!cancelled) {
          setConfiguredRelayCount(0);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.configuredRelayUrlsPorts]);

  const filteredConversations = useMemo(() => {
    const q = listFilter.trim().toLowerCase();
    const pinned = new Set(pinnedIds);
    const muted = new Set(mutedIds);
    const unread = new Set(unreadIds);
    const archived = new Set(archivedIds);
    const visible = showArchived
      ? conversations
      : conversations.filter((row) => !archived.has(row.id.trim().toLowerCase()));
    // K56 — kernel row.unreadCount (K55) ∪ chrome unreadIds.
    const unreadFiltered = showUnreadOnly
      ? visible.filter((row) => conversationHasUnread(row, unread))
      : visible;
    const mutedFiltered = showMutedOnly
      ? unreadFiltered.filter((row) => muted.has(row.id.trim().toLowerCase()))
      : unreadFiltered;
    const hideMutedFiltered = hideMuted
      ? mutedFiltered.filter((row) => !muted.has(row.id.trim().toLowerCase()))
      : mutedFiltered;
    const pinnedFiltered = showPinnedOnly
      ? hideMutedFiltered.filter((row) => pinned.has(row.id.trim().toLowerCase()))
      : hideMutedFiltered;
    const drafts = new Set(draftScopeIds);
    const draftsFiltered = showDraftsOnly
      ? pinnedFiltered.filter((row) => (
        drafts.has(row.id.trim().toLowerCase())
        || (row.id === activeConversationId && draft.trim().length > 0)
      ))
      : pinnedFiltered;
    const notes = new Set(noteScopeIds);
    const notesFiltered = showNotesOnly
      ? draftsFiltered.filter((row) => (
        notes.has(row.id.trim().toLowerCase())
        || (row.id === activeConversationId && threadNoteDraft.trim().length > 0)
      ))
      : draftsFiltered;
    const filtered = q
      ? notesFiltered.filter((row) => (
      row.peerLabel.toLowerCase().includes(q)
      || row.id.toLowerCase().includes(q)
      || row.preview.toLowerCase().includes(q)
      ))
      : notesFiltered;
    return [...filtered].sort((a, b) => {
      const aId = a.id.trim().toLowerCase();
      const bId = b.id.trim().toLowerCase();
      const aPinned = pinned.has(aId) ? 1 : 0;
      const bPinned = pinned.has(bId) ? 1 : 0;
      if (aPinned !== bPinned) {
        return bPinned - aPinned;
      }
      const aMuted = muted.has(aId) ? 1 : 0;
      const bMuted = muted.has(bId) ? 1 : 0;
      if (aMuted !== bMuted) {
        return aMuted - bMuted;
      }
      return compareConversationListRows(a, b, listSort);
    });
  }, [
    activeConversationId,
    archivedIds,
    conversations,
    draft,
    draftScopeIds,
    listFilter,
    listSort,
    mutedIds,
    noteScopeIds,
    pinnedIds,
    hideMuted,
    showArchived,
    showDraftsOnly,
    showMutedOnly,
    showNotesOnly,
    showPinnedOnly,
    showUnreadOnly,
    threadNoteDraft,
    unreadIds,
  ]);

  const conversationListSections = useMemo(
    () => partitionConversationListSections(filteredConversations, pinnedIds),
    [filteredConversations, pinnedIds],
  );

  const activeConversation = useMemo(() => (
    conversations.find((row) => row.id === activeConversationId) ?? null
  ), [conversations, activeConversationId]);

  /** U17 — props-driven presence label · empty until a port sets peerLastSeenAtMs. */
  const peerPresence = useMemo(
    () => formatLastSeenLabel(peerLastSeenAtMs, Date.now()),
    [peerLastSeenAtMs],
  );

  const refreshConversations = useCallback(async () => {
    const rows = await props.ports.listConversations();

    // MP1 — Matrix rooms are HS-scoped · not Soft L3 Trust CRM edges.
    if (protocolId === "matrix" || !props.trustPorts) {
      setConversations(rows);
      setActiveConversationId((current) => {
        if (current && rows.some((row) => row.id === current)) {
          return current;
        }
        if (current && protocolId !== "matrix") {
          return current;
        }
        return narrowViewport ? null : (rows[0]?.id ?? null);
      });
      return;
    }

    // K57 — ports keep membership; trust edges overlay labels + edge-only fill (no dual drop).
    const edges = await props.trustPorts.listEdges();
    const merged = mergePrivateTrustHomeList({ portRows: rows, edges });
    const mergedIds = new Set(merged.map((row) => normalizePeerPubkey(row.id)));
    setConversations(merged);
    setActiveConversationId((current) => {
      if (current && mergedIds.has(normalizePeerPubkey(current))) {
        return current;
      }
      return narrowViewport ? null : (merged[0]?.id ?? null);
    });
  }, [props.ports, props.trustPorts, narrowViewport, protocolId]);

  const refreshThread = useCallback(async (conversationId: string | null) => {
    if (!conversationId) {
      setThread([]);
      return;
    }
    // S1b — bounded page (≤200) · ≠ full-history hydrate · ≠ Soft L3 invent.
    const rows = await props.ports.listMessages(conversationId, {
      limit: S1_THREAD_PAGE_LIMIT,
    });
    // F1b — merge device-local edit residue · ≠ edit sync Pass.
    const merged = applyLocalMessageEdits(settingsProfileId, rows);
    setThread(merged);
    // F1a — lab search corpus from loaded thread · native no-op · ≠ search Pass.
    indexDmThreadIntoLabSearch(props.messageSearchPorts, merged);
    // R5d — inbound voice-signal plaintext → VoicePorts (hidden from bubbles).
    ingestInboundVoiceSignalsFromMessages(props.voicePorts, merged);
  }, [props.ports, props.voicePorts, props.messageSearchPorts, settingsProfileId]);

  // K58 / S1b — older page via beforeReceivedAt · same page bound · ≠ Soft L3 invent · ≠ delivered invent.
  const loadOlderThread = useCallback(async (conversationId: string) => {
    const id = conversationId.trim();
    if (!id) {
      return;
    }
    const oldest = thread.reduce<number | null>((acc, row) => {
      if (acc === null || row.sentAtUnixMs < acc) {
        return row.sentAtUnixMs;
      }
      return acc;
    }, null);
    if (oldest === null) {
      await refreshThread(id);
      return;
    }
    const older = await props.ports.listMessages(id, {
      beforeReceivedAt: oldest,
      limit: S1_THREAD_PAGE_LIMIT,
    });
    const mergedOlder = applyLocalMessageEdits(settingsProfileId, older);
    setThread((current) => mergeOlderThreadMessages(current, mergedOlder));
    // F1a — older page into lab search · native no-op.
    indexDmThreadIntoLabSearch(props.messageSearchPorts, mergedOlder);
    ingestInboundVoiceSignalsFromMessages(props.voicePorts, mergedOlder);
  }, [props.ports, props.voicePorts, props.messageSearchPorts, refreshThread, thread, settingsProfileId]);

  // K58 — inbound envelopes → persist + refresh (≠ live home pull Pass).
  const receiveInboundAndRefresh = useCallback(async (params: Readonly<{
    conversationId: string;
    peerPubkey: string;
    envelopes: ReadonlyArray<Readonly<{ envelope: string; eventId?: string }>>;
  }>) => {
    if (!props.ports.persistT3Inbound) {
      throw new Error("persistT3Inbound required for inbound refresh");
    }
    return applyInboundEnvelopesAndRefresh({
      persistT3Inbound: props.ports.persistT3Inbound,
      conversationId: params.conversationId,
      peerPubkey: params.peerPubkey,
      envelopes: params.envelopes,
      refreshThread,
      refreshConversations,
      refreshUnread: () => refreshUnreadIds(props.ports, settingsProfileId, setUnreadIds),
    });
  }, [
    props.ports,
    refreshConversations,
    refreshThread,
    settingsProfileId,
  ]);

  useEffect(() => {
    void refreshConversations();
  }, [refreshConversations]);

  useEffect(() => {
    void refreshThread(activeConversationId);
  }, [activeConversationId, refreshThread]);

  // K58 — Continuity/M6 may dispatch envelopes; ≠ live home pull Pass.
  useEffect(() => {
    const onInbound = (event: Event) => {
      const detail = (event as CustomEvent<{
        conversationId?: string;
        peerPubkey?: string;
        envelopes?: ReadonlyArray<Readonly<{ envelope: string; eventId?: string }>>;
      }>).detail;
      const conversationId = detail?.conversationId?.trim() ?? "";
      const peerPubkey = detail?.peerPubkey?.trim() ?? "";
      const envelopes = detail?.envelopes ?? [];
      if (!conversationId || !peerPubkey || envelopes.length === 0) {
        return;
      }
      void receiveInboundAndRefresh({ conversationId, peerPubkey, envelopes }).catch((error) => {
        setStatusLine(error instanceof Error ? error.message : "Inbound refresh failed");
      });
    };
    window.addEventListener("obscur-private-trust-inbound", onInbound);
    return () => window.removeEventListener("obscur-private-trust-inbound", onInbound);
  }, [receiveInboundAndRefresh]);

  const refreshQuarantine = useCallback(async () => {
    if (!props.quarantinePorts) {
      setQuarantineItems([]);
      return;
    }
    setQuarantineItems(await props.quarantinePorts.listPending());
  }, [props.quarantinePorts]);

  const refreshLocalCasIds = useCallback(async () => {
    if (!props.quarantinePorts) {
      setLocalCasIds(new Set());
      return;
    }
    const ids = new Set<string>();
    for (const message of thread) {
      const id = message.attachment?.quarantineItemId?.trim().toLowerCase();
      if (!id) {
        continue;
      }
      if (await props.quarantinePorts.hasItem(id)) {
        ids.add(id);
      }
    }
    setLocalCasIds(ids);
  }, [props.quarantinePorts, thread]);

  useEffect(() => {
    void refreshQuarantine();
  }, [refreshQuarantine]);

  useEffect(() => {
    void refreshLocalCasIds();
  }, [refreshLocalCasIds]);

  useEffect(() => {
    if (!props.voicePorts) {
      setVoiceStatus(null);
      return;
    }
    return props.voicePorts.subscribe(setVoiceStatus);
  }, [props.voicePorts]);

  const onAttachClick = () => {
    fileInputRef.current?.click();
  };

  const onRemovePendingAttachment = useCallback((id: string) => {
    setPendingAttachments((prev) => {
      const hit = prev.find((row) => row.id === id);
      if (hit) {
        URL.revokeObjectURL(hit.previewUrl);
      }
      return prev.filter((row) => row.id !== id);
    });
  }, []);

  const onStagePendingFiles = useCallback((files: FileList | null) => {
    if (!files || files.length === 0) {
      return;
    }
    const stamped = Date.now();
    const next = Array.from(files).map((file, index) => ({
      id: `pending-${stamped}-${index}-${file.name}`,
      file,
      previewUrl: URL.createObjectURL(file),
    }));
    setPendingAttachments((prev) => [...prev, ...next]);
    setStatusLine(
      next.length === 1
        ? `Staged ${next[0]?.file.name ?? "file"} · attach to quarantine when ready · ≠ media upload Pass`
        : `Staged ${next.length} files · attach to quarantine when ready · ≠ media upload Pass`,
    );
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  const callBusy = busy
    || (voiceStatus !== null && voiceStatus.phase !== "ended" && voiceStatus.phase !== "idle");

  const onStartVoice = async (callType: "voice" | "video") => {
    if (!props.voicePorts || !activeConversation) {
      return;
    }
    setPreferredDial(writePreferredDialType(settingsProfileId, callType));
    setStatusLine(null);
    try {
      await props.voicePorts.startOutgoing({
        peerId: activeConversation.id,
        peerLabel: activeConversation.peerLabel,
        callType,
      });
    } catch (error) {
      setStatusLine(error instanceof Error ? error.message : "Call failed");
    }
  };

  const onConfirmClearHistory = () => {
    if (
      !activeConversationId
      || (!props.ports.clearLocalHistory && !props.productSignalsPorts)
    ) {
      return;
    }
    const conversationId = activeConversationId;
    setClearHistoryConfirm(false);
    setBusy(true);
    setStatusLine(null);
    void (async () => {
      try {
        // B5w — peer local wipe port when present · still ≠ remote wipe Pass.
        if (props.productSignalsPorts) {
          await props.productSignalsPorts.wipePeerLocalThread(conversationId);
        }
        if (props.ports.clearLocalHistory) {
          await props.ports.clearLocalHistory(conversationId);
        }
        await refreshThread(conversationId);
        await refreshConversations();
        // K58 — unread refresh after clear (parity with send).
        await refreshUnreadIds(props.ports, settingsProfileId, setUnreadIds);
        setStatusLine(
          "Cleared local history · Soft L3 invent not claimed · ≠ peer remote wipe",
        );
      } catch (error) {
        setStatusLine(error instanceof Error ? error.message : "Clear history failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  const onDeleteLocalMessage = (messageId: string) => {
    if (!props.ports.deleteLocalMessage || !activeConversationId) {
      return;
    }
    const conversationId = activeConversationId;
    setBusy(true);
    setStatusLine(null);
    void (async () => {
      try {
        await props.ports.deleteLocalMessage!({
          conversationId,
          messageId,
        });
        await refreshThread(conversationId);
        await refreshConversations();
        // K58 — unread refresh after delete (parity with send).
        await refreshUnreadIds(props.ports, settingsProfileId, setUnreadIds);
        setStatusLine(
          "Deleted local message · Soft L3 invent not claimed · ≠ peer remote delete",
        );
      } catch (error) {
        setStatusLine(error instanceof Error ? error.message : "Delete failed");
      } finally {
        setBusy(false);
      }
    })();
  };

  const onCopyMessagePlaintext = (body: string) => {
    void (async () => {
      const ok = await copyMessagePlaintext(body);
      setStatusLine(
        ok
          ? "Copied plaintext · Soft L3 invent not claimed · ≠ Continuity invent · ≠ peer share invent"
          : "Copy failed · Soft L3 invent not claimed · ≠ Continuity invent",
      );
    })();
  };

  const onReplyCue = (message: PrivateTrustMessageRow) => {
    setReplyCue({
      messageId: message.id,
      body: message.body,
    });
    setStatusLine(
      "Reply cue set locally · Soft L3 invent not claimed · ≠ Continuity invent · ≠ multiparty reply Pass",
    );
  };

  const onToggleStar = (messageId: string) => {
    const nextStarred = !isMessageStarred(settingsProfileId, messageId);
    const next = setMessageStarred(settingsProfileId, messageId, nextStarred);
    setStarredIds(next);
    setStatusLine(
      nextStarred
        ? "Starred locally · Soft L3 invent not claimed · ≠ Continuity invent · ≠ wire star sync"
        : "Unstarred · Soft L3 invent not claimed · ≠ Continuity invent · ≠ wire star sync",
    );
  };

  const onToggleReaction = (messageId: string, emoji: MessageReactionEmoji) => {
    const next = toggleMessageReaction(settingsProfileId, messageId, emoji);
    setReactionStore(next);
    setReactionPickerMessageId(null);
    setStatusLine(
      "Reaction toggled locally · Soft L3 invent not claimed · ≠ reaction sync Pass · ≠ Continuity invent",
    );
  };

  const onExportThread = () => {
    if (!activeConversationId) {
      return;
    }
    const text = formatThreadPlaintext(
      thread.map((message) => ({
        sentAtUnixMs: message.sentAtUnixMs,
        direction: message.direction,
        body: message.body,
      })),
    );
    const ok = downloadThreadPlaintext(
      `obscur-thread-${activeConversationId.slice(0, 12)}.txt`,
      text || "(empty thread)\n",
    );
    setStatusLine(
      ok
        ? "Exported local thread plaintext · Soft L3 invent not claimed · ≠ Continuity invent · ≠ peer share invent"
        : "Export failed · Soft L3 invent not claimed · ≠ Continuity invent",
    );
  };

  const onExportStarred = () => {
    if (!activeConversationId) {
      return;
    }
    const starred = thread.filter((message) => starredIds.includes(message.id));
    const text = formatThreadPlaintext(
      starred.map((message) => ({
        sentAtUnixMs: message.sentAtUnixMs,
        direction: message.direction,
        body: message.body,
      })),
    );
    const ok = downloadThreadPlaintext(
      `obscur-starred-${activeConversationId.slice(0, 12)}.txt`,
      text || "(no starred messages)\n",
    );
    setStatusLine(
      ok
        ? "Exported starred plaintext · Soft L3 invent not claimed · ≠ Continuity invent · ≠ peer share invent"
        : "Export starred failed · Soft L3 invent not claimed · ≠ Continuity invent",
    );
  };

  const onMarkAllRead = () => {
    const ids = [...unreadIds];
    setUnreadIds([]);
    // K54 — ports clear when markConversationRead present; else local residue only.
    void (async () => {
      if (props.ports.markConversationRead) {
        for (const id of ids) {
          try {
            await props.ports.markConversationRead(id);
          } catch {
            // Best-effort per-conversation clear.
          }
        }
      } else {
        clearAllUnreadConversations(settingsProfileId);
      }
      await refreshUnreadIds(props.ports, settingsProfileId, setUnreadIds);
    })();
    setStatusLine(
      "Marked all conversations read · Soft L3 invent not claimed · ≠ Continuity invent · ≠ push invent",
    );
  };

  const onClearAllStars = () => {
    const next = clearAllStarredMessages(settingsProfileId);
    setStarredIds(next);
    setStatusLine(
      "Cleared all local stars · Soft L3 invent not claimed · ≠ Continuity invent · ≠ wire star sync",
    );
  };

  const onClearAllMutes = () => {
    const next = clearAllMutedConversations(settingsProfileId);
    setMutedIds(next);
    setStatusLine(
      "Cleared all local mutes · Soft L3 invent not claimed · ≠ Continuity invent · ≠ push invent",
    );
  };

  const onClearAllPins = () => {
    const next = clearAllPinnedConversations(settingsProfileId);
    setPinnedIds(next);
    setStatusLine(
      "Cleared all local pins · Soft L3 invent not claimed · ≠ Continuity invent",
    );
  };

  const onClearAllArchives = () => {
    const next = clearAllArchivedConversations(settingsProfileId);
    setArchivedIds(next);
    setStatusLine(
      "Cleared all local archives · Soft L3 invent not claimed · ≠ Continuity invent · ≠ peer remote archive",
    );
  };

  const onClearAllNotes = () => {
    const next = clearAllThreadNotes(settingsProfileId);
    setNoteScopeIds(next);
    setThreadNoteDraft("");
    setStatusLine(
      "Cleared all local notes · Soft L3 invent not claimed · ≠ Continuity invent · ≠ cloud notes invent",
    );
  };

  const onClearAllDrafts = () => {
    void (async () => {
      await clearAllComposerDraftsViaPorts(props.productSignalsPorts, settingsProfileId);
      const next = await listComposerDraftIdsViaPorts(
        props.productSignalsPorts,
        settingsProfileId,
      );
      setDraftScopeIds(next);
      setDraft("");
      setStatusLine(
        "Cleared all local drafts · Soft L3 invent not claimed · ≠ draft sync Pass · ≠ Continuity invent",
      );
    })();
  };

  const onFlushPendingAttachments = async () => {
    if (!props.quarantinePorts || pendingAttachments.length === 0 || busy) {
      return;
    }
    setBusy(true);
    setStatusLine(null);
    const staged = pendingAttachments;
    try {
      let attached = 0;
      let lastName = "";
      let lastQuarantined = false;
      let firstFailure: string | null = null;
      for (const row of staged) {
        const bytes = new Uint8Array(await row.file.arrayBuffer());
        const result = await props.quarantinePorts.attachBytes({
          fileName: row.file.name,
          mimeType: row.file.type || "application/octet-stream",
          bytes,
        });
        if (!result.ok) {
          firstFailure ??= result.reason;
          continue;
        }
        attached += 1;
        lastName = result.item.fileName;
        lastQuarantined = result.item.contentAvailabilityState === "quarantined";
      }
      for (const row of staged) {
        URL.revokeObjectURL(row.previewUrl);
      }
      setPendingAttachments([]);
      if (attached === 0) {
        setStatusLine(firstFailure ?? "Attach failed");
        return;
      }
      if (attached === 1) {
        setStatusLine(
          lastQuarantined
            ? `Attached ${lastName} (quarantined · preview denied)`
            : `Attached ${lastName}`,
        );
      } else {
        setStatusLine(
          firstFailure
            ? `Attached ${attached} of ${staged.length} files · some failed (${firstFailure})`
            : `Attached ${attached} files`,
        );
      }
      await refreshQuarantine();
    } finally {
      setBusy(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const selectProtocol = (next: PrivateTrustProtocolId) => {
    props.ports.setProtocolId(next);
    setProtocolId(props.ports.resolveProtocolId());
    setActiveConversationId(null);
    setStatusLine(
      next === "matrix"
        ? "Matrix · Olm product path · dual_login product path · Settings → Matrix · ≠ Olm Pass · ≠ dual_login Pass · ≠ promote Pass"
        : null,
    );
  };

  const onEdgesChanged = async () => {
    if (props.trustPorts && props.ports.ensurePeerConversation) {
      const edges = await props.trustPorts.listEdges();
      for (const edge of edges) {
        if (isTrustHomeListState(edge.state)) {
          await props.ports.ensurePeerConversation(edge.peerPubkey);
        }
      }
    }
    await refreshConversations();
  };

  const onEditLocalMessage = (message: PrivateTrustMessageRow) => {
    if (message.direction !== "out" || !props.ports.editLocalMessage) {
      return;
    }
    setEditingMessageId(message.id);
    setReplyCue(null);
    setDraft(message.body);
    setStatusLine(
      "Editing local message · Soft L3 invent not claimed · ≠ edit sync Pass",
    );
    focusComposer();
  };

  const onClearEditing = () => {
    setEditingMessageId(null);
    if (activeConversationId) {
      void loadComposerDraftViaPorts(
        props.productSignalsPorts,
        settingsProfileId,
        activeConversationId,
      ).then((text) => {
        setDraft(text);
      }).catch(() => {
        setDraft("");
      });
    } else {
      setDraft("");
    }
    setStatusLine(null);
  };

  const onSend = async () => {
    if (!activeConversationId || busy) {
      return;
    }
    if (editingMessageId && props.ports.editLocalMessage) {
      const body = draft;
      if (!body.trim()) {
        return;
      }
      setBusy(true);
      setStatusLine(null);
      try {
        await props.ports.editLocalMessage({
          conversationId: activeConversationId,
          messageId: editingMessageId,
          body,
        });
        setEditingMessageId(null);
        // F1c — clear draft via ports · ≠ draft sync Pass.
        void clearComposerDraftViaPorts(
          props.productSignalsPorts,
          settingsProfileId,
          activeConversationId,
        );
        setDraft("");
        setDraftScopeIds((prev) => prev.filter((id) => id !== activeConversationId));
        await refreshThread(activeConversationId);
        await refreshConversations();
        setStatusLine(
          "Edited locally · Soft L3 invent not claimed · ≠ edit sync Pass · ≠ peer remote edit",
        );
      } catch (error) {
        setStatusLine(error instanceof Error ? error.message : "Edit failed");
      } finally {
        setBusy(false);
      }
      return;
    }
    const body = formatReplyQuotedPlaintext(replyCue, draft);
    if (!body.trim()) {
      return;
    }
    setBusy(true);
    setStatusLine(null);
    try {
      const result = await props.ports.sendDm({
        conversationId: activeConversationId,
        body,
        carrier: protocolId,
      });
      if (!result.ok) {
        setStatusLine(result.error ?? result.reasonCode ?? "Send refused");
        return;
      }
      // F1c — clear draft via ports · ≠ draft sync Pass.
      void clearComposerDraftViaPorts(
        props.productSignalsPorts,
        settingsProfileId,
        activeConversationId,
      );
      setDraft("");
      setDraftScopeIds((prev) => prev.filter((id) => id !== activeConversationId));
      setReplyCue(null);
      // B5w — clear local typing · bump presence · never invent delivered from home ACK.
      if (props.productSignalsPorts) {
        await props.productSignalsPorts.setTyping({
          conversationId: activeConversationId,
          isTyping: false,
        }).catch(() => undefined);
        await props.productSignalsPorts.setPresence({
          peerOrConversationId: activeConversationId,
          lastSeenAtMs: Date.now(),
        }).catch(() => undefined);
        setPeerLastSeenAtMs(Date.now());
      }
      setStatusLine(
        result.deliveryStatus === "accepted"
          ? "Accepted by home (≠ delivered)"
          : "Sent",
      );
      await refreshConversations();
      await refreshThread(activeConversationId);
      // K57 — keep unread badge/filter aligned after send.
      await refreshUnreadIds(props.ports, settingsProfileId, setUnreadIds);
    } finally {
      setBusy(false);
    }
  };

  /** G4c-wire — place quarantine pointer on thread (lab local / native T3). */
  const onSendQuarantineToChat = async (item: QuarantineItem) => {
    if (!activeConversationId || busy || !props.ports.sendQuarantineAttachment) {
      return;
    }
    setBusy(true);
    setStatusLine(null);
    try {
      const result = await props.ports.sendQuarantineAttachment({
        conversationId: activeConversationId,
        carrier: protocolId,
        attachment: {
          quarantineItemId: item.id,
          fileName: item.fileName,
          mimeType: item.mimeType,
          contentAvailabilityState: item.contentAvailabilityState,
          byteLength: item.byteLength,
        },
      });
      if (!result.ok) {
        setStatusLine(result.error ?? result.reasonCode ?? "Attachment send refused");
        return;
      }
      setStatusLine(
        `Attachment pointer on thread: ${item.fileName} · Fetch when peer transport present`,
      );
      await refreshConversations();
      await refreshThread(activeConversationId);
      await refreshUnreadIds(props.ports, settingsProfileId, setUnreadIds);
    } finally {
      setBusy(false);
    }
  };

  /** G4 peer CAS — fetch missing pointer bytes into local quarantine. */
  const onFetchCasBlob = async (message: PrivateTrustMessageRow) => {
    const attachment = message.attachment;
    if (!attachment || !props.quarantinePorts || !props.casBlobTransport || busy) {
      return;
    }
    const id = attachment.quarantineItemId.trim().toLowerCase();
    setBusy(true);
    setFetchingCasId(id);
    setStatusLine(null);
    try {
      const result = await fetchPeerCasBlobIntoQuarantine({
        quarantine: props.quarantinePorts,
        transport: props.casBlobTransport,
        attachment,
      });
      if (!result.ok) {
        setStatusLine(
          result.reason === "hash_mismatch"
            ? `CAS refuse · hash mismatch${result.detail ? ` (${result.detail})` : ""}`
            : result.reason === "transport_miss"
              ? "CAS miss · peer offer unavailable"
              : `CAS fetch failed · ${result.reason}`,
        );
        return;
      }
      setStatusLine(
        result.alreadyLocal
          ? `Already local · ${attachment.fileName}`
          : `Fetched · verified · ${attachment.fileName}`,
      );
      await refreshQuarantine();
      await refreshLocalCasIds();
    } finally {
      setFetchingCasId(null);
      setBusy(false);
    }
  };

  const visibleThread = useMemo(() => {
    const base = thread.filter((message) => !shouldHideVoiceSignalBody(message.body));
    if (!showStarredOnly) {
      return base;
    }
    const starred = new Set(starredIds);
    return base.filter((message) => starred.has(message.id));
  }, [showStarredOnly, starredIds, thread]);

  /** U5 — presentational unread cue when local unread marker is set (≠ Soft L3 invent). */
  const firstUnreadMessageId = useMemo(() => {
    if (!activeConversationId) {
      return null;
    }
    if (!isConversationUnread(settingsProfileId, activeConversationId)) {
      return null;
    }
    return visibleThread.find((message) => message.direction === "in")?.id ?? null;
  }, [activeConversationId, settingsProfileId, visibleThread]);

  const threadChromeItems = useMemo(
    () => buildThreadChromeItems(visibleThread, {
      firstUnreadMessageId,
    }),
    [firstUnreadMessageId, visibleThread],
  );

  const onJumpToLatest = () => {
    threadEndRef.current?.scrollIntoView({ block: "end", behavior: "smooth" });
    setNearThreadBottom(true);
    setStatusLine(
      "Jumped to latest · Soft L3 invent not claimed · ≠ Continuity invent · ≠ multiparty sync Pass",
    );
  };

  const onJumpToFirstUnread = () => {
    const unreadId = findFirstUnreadMessageId({ firstUnreadMessageId });
    if (!unreadId) {
      return;
    }
    const el = document.querySelector<HTMLElement>(
      `[data-testid="thread-unread-divider"][data-unread-message-id="${unreadId}"]`,
    );
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
    setStatusLine(
      "Jumped to first unread · Soft L3 invent not claimed · ≠ Continuity invent · ≠ push invent",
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
  }, [visibleThread.length, activeConversationId]);

  const onCopyScopeId = () => {
    if (!activeConversationId) {
      return;
    }
    void (async () => {
      const ok = await copyMessagePlaintext(activeConversationId);
      setStatusLine(
        ok
          ? "Copied conversation id · Soft L3 invent not claimed · ≠ Continuity invent · ≠ peer share invent"
          : "Copy id failed · Soft L3 invent not claimed · ≠ Continuity invent",
      );
    })();
  };

  const onSaveThreadNote = () => {
    if (!activeConversationId) {
      return;
    }
    const saved = writeThreadNote(settingsProfileId, activeConversationId, threadNoteDraft);
    setNoteScopeIds(listThreadNoteScopeIds(settingsProfileId));
    setThreadNoteDraft(saved);
    setStatusLine(
      saved
        ? "Thread note saved locally · Soft L3 invent not claimed · ≠ Continuity invent · ≠ cloud notes invent"
        : "Thread note cleared · Soft L3 invent not claimed · ≠ Continuity invent",
    );
  };

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ block: "end" });
  }, [visibleThread.length, activeConversationId]);

  const focusComposer = useCallback(() => {
    const draft = document.querySelector<HTMLTextAreaElement>(
      '[data-testid="composer-draft"]',
    );
    composerDraftRef.current = draft;
    draft?.focus();
  }, []);

  useEffect(() => {
    if (!chatsActive) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (narrowPane === "thread") {
          backToConversationList();
          event.preventDefault();
          return;
        }
        if (listFilter.trim()) {
          setListFilter("");
          event.preventDefault();
          return;
        }
      }

      const typing = isTypingTarget(event.target);
      if (typing && event.key !== "Escape") {
        return;
      }

      const ids = filteredConversations.map((row) => row.id);
      const lower = event.key.toLowerCase();
      if (event.key === "ArrowDown" || lower === "j") {
        const next = stepConversationSelection(ids, activeConversationId, "next");
        if (next) {
          setActiveConversationId(next);
          event.preventDefault();
        }
        return;
      }
      if (event.key === "ArrowUp" || lower === "k") {
        const prev = stepConversationSelection(ids, activeConversationId, "prev");
        if (prev) {
          setActiveConversationId(prev);
          event.preventDefault();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    chatsActive,
    filteredConversations,
    activeConversationId,
    listFilter,
    narrowPane,
    backToConversationList,
  ]);

  const threadEmptyVariant = conversations.length === 0
    ? "no-conversations"
    : activeConversationId === null
      ? "no-selection"
      : visibleThread.length === 0
        ? "empty-thread"
        : null;

  const openTrust = () => setActiveDoor("trust");
  const openContinuity = () => setActiveDoor("continuity");
  const openFiles = () => setActiveDoor("files");
  const openChats = () => setActiveDoor(null);
  const clearFilter = () => setListFilter("");
  const selectFirstConversation = () => {
    const first = filteredConversations[0]?.id ?? conversations[0]?.id ?? null;
    if (first) {
      setActiveConversationId(first);
    }
  };
  const onOpenSearchHit = (hit: MessageSearchHit) => {
    const scopeId = hit.scopeId.trim();
    const source = hit.source.trim().toLowerCase();
    const eventId = hit.eventId.trim();
    if (!scopeId) {
      setStatusLine("Search hit missing scope");
      return;
    }
    if (source === "group") {
      setPendingOpenGroupId(scopeId);
      setPendingGroupHighlightEventId(eventId || null);
      setActiveDoor("groups");
      setStatusLine(
        `Group hit · open room ${scopeId.slice(0, 12)}… in Groups · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ cloud search invent`,
      );
      return;
    }
    setActiveDoor(null);
    setActiveConversationId(scopeId);
    setHighlightMessageId(eventId || null);
    setStatusLine(`Opened search hit in chat · Soft L3 invent not claimed · ≠ cloud search invent`);
  };

  useEffect(() => {
    const id = highlightMessageId?.trim() || "";
    if (!id || !activeConversationId) {
      return;
    }
    const frame = window.requestAnimationFrame(() => {
      scrollMessageIntoView({
        messageId: id,
        root: threadScrollRef.current,
      });
    });
    const clearTimer = window.setTimeout(() => {
      setHighlightMessageId((current) => (current === id ? null : current));
    }, 2200);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(clearTimer);
    };
  }, [highlightMessageId, activeConversationId, visibleThread.length]);
  const chatDensity = compactUi ? "compact" : "default";
  const emptyDensity = chatDensity;

  const doorNodes = {
    settings: (
      <Suspense fallback={DoorSuspenseFallback}>
        <SettingsDoor
          profileId={props.profileId ?? LAB_AUTH_DOOR_DEFAULTS.profileId}
          configuredRelayUrlsPorts={props.configuredRelayUrlsPorts}
          relayCheckpointsPorts={props.relayCheckpointsPorts}
          callRecordsPorts={props.callRecordsPorts}
          messageSearchPorts={props.messageSearchPorts}
          onOpenSearchHit={
            props.messageSearchPorts ? onOpenSearchHit : undefined
          }
          profileWipePorts={props.profileWipePorts}
          productSignalsPorts={props.productSignalsPorts}
          dmTombstonesPorts={props.dmTombstonesPorts}
          outboxDuePorts={props.outboxDuePorts}
          drSessionMetaPorts={props.drSessionMetaPorts}
          demoFace={props.demoFace}
        />
      </Suspense>
    ),
    home: (
      <Suspense fallback={DoorSuspenseFallback}>
        <PrivateHomeSessionDoor
          profileId={props.profileId ?? LAB_AUTH_DOOR_DEFAULTS.profileId}
        />
      </Suspense>
    ),
    trust: props.trustPorts
      ? (
        <Suspense fallback={DoorSuspenseFallback}>
          <TrustDoor
            ports={props.trustPorts}
            selfPubkey={props.selfPubkey}
            onEdgesChanged={() => {
              void onEdgesChanged();
            }}
          />
        </Suspense>
      )
      : (
        <div className="auth-actions">
          <p className="muted" data-testid="trust-door-missing">
            Trust ports unavailable
          </p>
        </div>
      ),
    continuity: props.continuityPorts
      ? (
        <Suspense fallback={DoorSuspenseFallback}>
          <ContinuityDoor ports={props.continuityPorts} />
        </Suspense>
      )
      : null,
    files: props.quarantinePorts
      ? (
        <Suspense fallback={DoorSuspenseFallback}>
          <StorageDoor
            ports={props.quarantinePorts}
            items={quarantineItems}
            onItemsChanged={refreshQuarantine}
            demoFace={props.demoFace}
            vaultMediaIndexPorts={props.vaultMediaIndexPorts}
            fileTransferWire={props.fileTransferWire}
            onSendToChat={
              props.ports.sendQuarantineAttachment
                ? onSendQuarantineToChat
                : undefined
            }
            sendToChatDisabled={!activeConversationId || busy}
          />
        </Suspense>
      )
      : null,
    groups: (
      <Suspense fallback={DoorSuspenseFallback}>
        <GroupsDoor
          onOpenTrust={openTrust}
          joinedGroupsPorts={props.joinedGroupsPorts}
          multipartyWire={props.multipartyWire}
          profileId={props.profileId ?? LAB_AUTH_DOOR_DEFAULTS.profileId}
          messageSearchPorts={props.messageSearchPorts}
          pendingOpenGroupId={pendingOpenGroupId}
          onPendingOpenGroupConsumed={() => setPendingOpenGroupId(null)}
          pendingHighlightEventId={pendingGroupHighlightEventId}
          onPendingHighlightEventConsumed={() => setPendingGroupHighlightEventId(null)}
          demoFace={props.demoFace}
        />
      </Suspense>
    ),
  };

  return (
    <section
      className={`pt-home pt-shell${compactUi ? " pt-shell-compact" : ""}`}
      data-testid="private-trust-home"
      data-obscur-visual={S1_VISUAL_STAMP}
      data-compact={compactUi ? "true" : "false"}
    >

      <header className="pt-home-header pt-shell-header">
        <div>
          <p className="brand" data-testid="pt-brand">Obscur</p>
          <h1 data-testid="pt-messages-title">Messages</h1>
          {displayName ? (
            <div className="auth-actions">
              <p className="pt-shell-display-name" data-testid="shell-display-name">
                {displayName}
              </p>

            </div>
          ) : null}
          <p className="lede pt-shell-lede" data-testid="pt-shell-lede">Your private chats — people you trust live in Trust</p>
          </div>
        {props.onLock ? (
          <>
            <Button
              type="button"
              variant="outline"
              data-testid="shell-lock"
              onClick={props.onLock}
            >
              Lock
            </Button>

          </>
        ) : null}
      </header>

      <div className="pt-shell-body">
        <Button
          type="button"
          size="sm"
          variant={chatsActive ? "primary" : "outline"}
          className="pt-shell-chats"
          data-testid="shell-nav-chats"
          aria-pressed={chatsActive}
          onClick={openChats}
        >
          Chats
        </Button>

        <ProductDoors
          variant="shell"
          activeDoor={activeDoor}
          onActiveDoorChange={setActiveDoor}
          settings={doorNodes.settings}
          home={doorNodes.home}
          trust={doorNodes.trust}
          groups={doorNodes.groups}
          files={doorNodes.files}
          continuity={doorNodes.continuity}
        />

        {chatsActive ? (
          <MessengerShellLayout
            className="pt-shell-main"
            narrow={narrowViewport}
          >
            <div className="pt-carrier-bar" data-testid="pt-carrier-bar">

      <div
        className="pt-protocol-chips"
        role="group"
        aria-label="Active protocol"
        data-testid="pt-protocol-chips"
      >
        <span className="sr-only" data-testid="pt-protocol-chips-aria-label">Active protocol</span>
        {PROTOCOL_CHIPS.map((chip) => (
          <span key={chip.id} className="auth-actions">
            <button
              type="button"
              className={chip.id === protocolId ? "pt-chip active" : "pt-chip"}
              data-testid={`pt-protocol-chip-${chip.id}`}
              onClick={() => selectProtocol(chip.id)}
            >
              <span data-testid={`pt-protocol-chip-${chip.id}-label`}>{chip.label}</span>
            </button>
              </span>
        ))}
      </div>
      {transportCopy ? (
                <div className="auth-actions">
        <p className="pt-transport" data-testid="hdc-t3-chrome">
          <strong data-testid="hdc-t3-label">{transportCopy.label}</strong>
          <span data-testid="hdc-t3-detail">{transportCopy.detail}</span>
          </p>

                </div>
              ) : protocolId === "matrix" ? (
                <div className="auth-actions">
                  <p className="pt-transport" data-testid="matrix-face-chrome">
                    <strong data-testid="pt-matrix-cs-label">Matrix · CS</strong>
                    <span data-testid="pt-matrix-cs-honesty">Matrix homeserver path · end-to-end encryption Pass not claimed</span>
                    </p>

                </div>
              ) : (
                <>
                <p className="pt-transport muted" data-testid="pt-module-face">Module face · not private-trust primary</p>
                </>
              )}
            </div>

            <ResponsiveShellFrame narrowPane={narrowPane}>

              {narrowPane !== "thread" ? (
        <aside className="pt-list" aria-label="Conversations" data-testid="conversation-list">
          <span className="sr-only" data-testid="conversation-list-aria-label">Conversations</span>
          <div className="auth-actions">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="conversation-list-refresh"
                    disabled={busy}
                    onClick={() => {
                      void (async () => {
                        try {
                          await refreshConversations();
                          setStatusLine("Conversations refreshed · ≠ delivered invent · Soft L3 Fixed not claimed");
                        } catch (error) {
                          setStatusLine(error instanceof Error ? error.message : "Refresh failed");
                        }
                      })();
                    }}
                  >
                    Refresh list
                  </Button>

                </div>
          <SidebarListChromeView
            activeTab={sidebarListTab}
            onTabChange={setSidebarListTab}
            searchQuery={listFilter}
            onSearchChange={setListFilter}
            chatsUnread={unreadIds.length}
            requestsUnread={0}
            onNewChat={openTrust}
            newChatDisabled={busy}
          />
          {sidebarListTab === "requests" ? (
                  <EmptyThreadView
                    variant="no-conversations"
                    density={emptyDensity}
                    onOpenTrust={openTrust}
                    onOpenContinuity={props.continuityPorts ? openContinuity : undefined}
                  />
          ) : conversations.length === 0 ? (
                  <EmptyThreadView
                    variant="no-conversations"
                    density={emptyDensity}
                    onOpenTrust={openTrust}
                    onOpenContinuity={props.continuityPorts ? openContinuity : undefined}
                  />
          ) : (
            <>
              <label className="pt-list-filter" data-testid="pt-list-filter-label">
                <span className="muted" data-testid="pt-list-filter-caption">Filter</span>
                <input
                  type="search"
                  data-testid="conversation-filter"
                  value={listFilter}
                  onChange={(event) => setListFilter(event.target.value)}
                  placeholder="Peer label or pubkey…"
                  spellCheck={false}
                />
                <span className="sr-only" data-testid="conversation-filter-placeholder">Peer label or pubkey…</span>
                </label>
              {listFilter.trim() ? (
                      <><Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="conversation-filter-clear"
                        disabled={busy}
                        onClick={() => setListFilter("")}
                      >
                        Clear list filter
                      </Button>
                      
                      </>
                    ) : null}

                    <div className="auth-actions">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-show-archived"
                        data-show-archived={showArchived ? "true" : "false"}
                        onClick={() => setShowArchived((value) => !value)}
                      >
                        {showArchived
                          ? `Hide archived (${archivedIds.length})`
                          : `Show archived (${archivedIds.length})`}
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-mark-all-read"
                        disabled={busy || unreadIds.length === 0}
                        onClick={onMarkAllRead}
                      >
                        Mark all read ({unreadIds.length})
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-clear-mutes"
                        disabled={busy || mutedIds.length === 0}
                        onClick={onClearAllMutes}
                      >
                        Clear mutes ({mutedIds.length})
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-clear-pins"
                        disabled={busy || pinnedIds.length === 0}
                        onClick={onClearAllPins}
                      >
                        Clear pins ({pinnedIds.length})
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-clear-archives"
                        disabled={busy || archivedIds.length === 0}
                        onClick={onClearAllArchives}
                      >
                        Clear archives ({archivedIds.length})
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-clear-notes"
                        disabled={busy || noteScopeIds.length === 0}
                        onClick={onClearAllNotes}
                      >
                        Clear notes ({noteScopeIds.length})
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-clear-drafts"
                        disabled={busy || draftScopeIds.length === 0}
                        onClick={onClearAllDrafts}
                      >
                        Clear drafts ({draftScopeIds.length})
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-list-sort"
                        data-sort={listSort}
                        disabled={busy}
                        onClick={() => setListSort((value) => nextConversationListSort(value))}
                      >
                        Sort: {conversationListSortLabel(listSort)}
                      </Button>

                      <ConversationListScopeBar
                        chips={buildConversationListScopeChips({
                          unreadOnly: showUnreadOnly,
                          mutedOnly: showMutedOnly,
                          hideMuted,
                          pinnedOnly: showPinnedOnly,
                          draftsOnly: showDraftsOnly,
                          notesOnly: showNotesOnly,
                        })}
                        disabled={busy}
                        onToggle={(id) => {
                          if (id === "unread") {
                            setShowUnreadOnly((value) => !value);
                            return;
                          }
                          if (id === "muted") {
                            setShowMutedOnly((value) => !value);
                            return;
                          }
                          if (id === "hideMuted") {
                            setHideMuted((value) => !value);
                            return;
                          }
                          if (id === "pinned") {
                            setShowPinnedOnly((value) => !value);
                            return;
                          }
                          if (id === "drafts") {
                            setShowDraftsOnly((value) => !value);
                            return;
                          }
                          if (id === "notes") {
                            setShowNotesOnly((value) => !value);
                          }
                        }}
                      />
                      <ConversationListActiveScopeSummarySurface
                        summary={formatConversationListActiveScopeSummary(
                          buildConversationListScopeChips({
                            unreadOnly: showUnreadOnly,
                            mutedOnly: showMutedOnly,
                            hideMuted,
                            pinnedOnly: showPinnedOnly,
                            draftsOnly: showDraftsOnly,
                            notesOnly: showNotesOnly,
                          }),
                        )}
                        clearBusy={busy}
                        onClear={() => {
                          setShowUnreadOnly(false);
                          setShowMutedOnly(false);
                          setHideMuted(false);
                          setShowPinnedOnly(false);
                          setShowDraftsOnly(false);
                          setShowNotesOnly(false);
                        }}
                      />
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-unread-only"
                        data-active={showUnreadOnly ? "true" : "false"}
                        disabled={busy}
                        onClick={() => setShowUnreadOnly((value) => !value)}
                      >
                        {showUnreadOnly ? "Show all" : "Unread only"}
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-muted-only"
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
                        data-testid="chats-hide-muted"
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
                        data-testid="chats-pinned-only"
                        data-active={showPinnedOnly ? "true" : "false"}
                        disabled={busy}
                        onClick={() => setShowPinnedOnly((value) => !value)}
                      >
                        {showPinnedOnly ? "Show all" : "Pinned only"}
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-drafts-only"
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
                        data-testid="chats-notes-only"
                        data-active={showNotesOnly ? "true" : "false"}
                        disabled={busy}
                        onClick={() => setShowNotesOnly((value) => !value)}
                      >
                        {showNotesOnly ? "Show all" : "Notes only"}
                      </Button>

                      <p className="muted" data-testid="chats-conversations-count">
                        Conversations: {conversations.length}
                        {listFilter.trim()
                          ? ` · showing ${filteredConversations.length}`
                          : ""}
                      </p>
                      <p className="muted" data-testid="chats-notes-count">
                        Notes: {noteScopeIds.length}
                      </p>
                      <p className="muted" data-testid="chats-drafts-count">
                        Drafts: {draftScopeIds.length}
                      </p>
                      <p className="muted" data-testid="chats-stars-count">
                        Stars: {starredIds.length}
                      </p>
                      <p className="muted" data-testid="chats-unread-count">
                        Unread: {unreadIds.length}
                      </p>
                      <p className="muted" data-testid="chats-muted-count">
                        Muted: {mutedIds.length}
                      </p>
                      <p className="muted" data-testid="chats-pinned-count">
                        Pinned: {pinnedIds.length}
                      </p>
                      <p className="muted" data-testid="chats-archived-count">
                        Archived: {archivedIds.length}
                      </p>
                      </div>
                    {props.messageSearchPorts ? (
                      <Suspense fallback={DoorSuspenseFallback}>
                        <MessageSearchPanel
                          ports={props.messageSearchPorts}
                          testIdPrefix="chats"
                          title="Message search"
                          honesty="Local store · Soft L3 invent not claimed · Continuity invent not claimed"
                          onOpenHit={onOpenSearchHit}
                        />
                      </Suspense>
                    ) : null}
                    <ProductStatusStrip
                      testId="show-archived-list"
                      label={showArchived ? "Showing archived" : "Archived hidden"}
                      actionLabel={showArchived ? "Hide archived" : undefined}
                      actionDisabled={busy}
                      onAction={
                        showArchived
                          ? () => {
                              setShowArchived(false);
                              setStatusLine(
                                "Archived hidden · Soft L3 invent not claimed · ≠ archive sync Pass",
                              );
                            }
                          : undefined
                      }
                    />
                    <ProductStatusStrip
                      testId="list-sort-mode"
                      label={`Sort: ${conversationListSortLabel(listSort)}`}
                      actionLabel={listSort !== "newest" ? "Newest first" : undefined}
                      actionDisabled={busy}
                      onAction={
                        listSort !== "newest"
                          ? () => {
                              setListSort("newest");
                              setStatusLine(
                                "Sort: Newest · Soft L3 invent not claimed · ≠ sort sync Pass",
                              );
                            }
                          : undefined
                      }
                    />
                    <ProductStatusStrip
                      testId="list-filter-text"
                      label={listFilter.trim() ? `Filter: ${listFilter.trim()}` : "No list filter"}
                      actionLabel={listFilter.trim() ? "Clear filter" : undefined}
                      actionDisabled={busy}
                      onAction={
                        listFilter.trim()
                          ? () => {
                              clearFilter();
                              setStatusLine(
                                "List filter cleared · Soft L3 invent not claimed · ≠ search sync Pass",
                              );
                            }
                          : undefined
                      }
                    />
                    {filteredConversations.length === 0 ? (
                      <EmptyThreadView
                        variant="filter-empty"
                        density={emptyDensity}
                        onClearFilter={clearFilter}
                      />
              ) : (
                conversationListSections.map((section) => (
                  <div
                    key={section.id}
                    className="pt-conversation-list-section"
                    data-testid="conversation-list-section"
                    data-section-id={section.id}
                  >
                    {conversationListSections.length > 1 ? (
                      <ConversationListSectionHeader
                        label={section.label}
                        sectionId={section.id}
                      />
                    ) : null}
                    {section.rows.map((row) => (
                      <ConversationRowSurface
                        key={row.id}
                        {...mapPrivateTrustRowToConversationViewProps({
                          row: {
                            ...row,
                            unreadCount: conversationUnreadBadgeCount(row, unreadIds),
                          },
                          selectedId: activeConversationId,
                          onSelect: (id) => {
                            setClearHistoryConfirm(false);
                            setActiveConversationId(id);
                          },
                          density: chatDensity,
                          pinned: isConversationPinned(settingsProfileId, row.id),
                          muted: isConversationMuted(settingsProfileId, row.id),
                          archived: isConversationArchived(settingsProfileId, row.id),
                          hasDraft:
                            draftScopeIds.includes(row.id)
                            || (
                              row.id === activeConversationId
                              && draft.trim().length > 0
                            ),
                          hasNote:
                            Boolean(readThreadNote(settingsProfileId, row.id).trim())
                            || (
                              row.id === activeConversationId
                              && threadNoteDraft.trim().length > 0
                            ),
                          metaTime: formatMessageTimestamp(
                            row.updatedAtUnixMs,
                            relativeTimestamps ? "relative" : "clock",
                          ),
                          presenceTone:
                            row.id === activeConversationId
                              && peerPresence.tone !== "unknown"
                              && peerPresence.label
                              ? peerPresence.tone
                              : null,
                        })}
                      />
                    ))}
                  </div>
                ))
              )}
            </>
          )}
        </aside>
              ) : null}

              {narrowPane !== "list" ? (
              <ThreadColumnFrame
                narrow={narrowPane === "thread"}
              >
          {activeConversation ? (
                  narrowPane === "thread" ? (
                    <ThreadHeaderBar
                      title={resolveNarrowThreadTitle({
                        peerLabel: activeConversation.peerLabel,
                        peerId: activeConversation.id,
                        displayNameHint: displayName || null,
                      })}
                      subtitle={shortPeerLabel(activeConversation.id)}
                      presenceLabel={peerPresence.label}
                      presenceTone={peerPresence.tone}
                      onBack={backToConversationList}
                      actions={(
                        <div className="pt-peer-call-actions">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="message-thread-copy-scope-id"
                            disabled={busy}
                            onClick={onCopyScopeId}
                          >
                            Copy id
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="message-thread-refresh"
                            disabled={busy}
                            onClick={() => {
                              void (async () => {
                                try {
                                  await refreshThread(activeConversation.id);
                                  setStatusLine("Thread refreshed · ≠ delivered invent · Soft L3 Fixed not claimed");
                                } catch (error) {
                                  setStatusLine(error instanceof Error ? error.message : "Refresh failed");
                                }
                              })();
                            }}
                          >
                            Refresh thread
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="message-thread-load-older"
                            disabled={busy || thread.length === 0}
                            onClick={() => {
                              void (async () => {
                                try {
                                  await loadOlderThread(activeConversation.id);
                                  setStatusLine(
                                    "Loaded older · Soft L3 invent not claimed · ≠ delivered invent",
                                  );
                                } catch (error) {
                                  setStatusLine(error instanceof Error ? error.message : "Load older failed");
                                }
                              })();
                            }}
                          >
                            Load older
                          </Button>

                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="chats-pin-conversation"
                            disabled={busy}
                            onClick={onTogglePin}
                          >
                            {isConversationPinned(settingsProfileId, activeConversation.id)
                              ? "Unpin"
                              : "Pin"}
                          </Button>

<Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="chats-mute-toggle"
                            disabled={busy}
                            onClick={onToggleMute}
                          >
                            {isConversationMuted(settingsProfileId, activeConversation.id)
                              ? "Unmute"
                              : "Mute"}
                          </Button>

<Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="chats-archive-toggle"
                            disabled={busy}
                            onClick={onToggleArchive}
                          >
                            {isConversationArchived(settingsProfileId, activeConversation.id)
                              ? "Unarchive"
                              : "Archive"}
                          </Button>

<Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="chats-unread-toggle"
                            disabled={busy}
                            onClick={onToggleUnread}
                          >
                            {isConversationUnread(settingsProfileId, activeConversation.id)
                              ? "Mark read"
                              : "Mark unread"}
                          </Button>

<Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="chats-export-thread"
                            disabled={busy}
                            onClick={onExportThread}
                          >
                            Export
                          </Button>

<Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="chats-export-starred"
                            disabled={busy}
                            onClick={onExportStarred}
                          >
                            Export starred
                          </Button>

<Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="chats-clear-stars"
                            disabled={busy || starredIds.length === 0}
                            onClick={onClearAllStars}
                          >
                            Clear stars ({starredIds.length})
                          </Button>

<Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="chats-relative-time"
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
                            data-testid="chats-jump-latest"
                            disabled={busy}
                            onClick={onJumpToLatest}
                          >
                            Latest
                          </Button>

                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            data-testid="chats-starred-only"
                            data-active={showStarredOnly ? "true" : "false"}
                            disabled={busy}
                            onClick={() => setShowStarredOnly((value) => !value)}
                          >
                            {showStarredOnly ? "Show all" : "Starred only"}
                          </Button>

                          {props.ports.clearLocalHistory ? (
                            <><Button
                              type="button"
                              size="sm"
                              variant="outline"
                              data-testid="chats-clear-history"
                              disabled={busy}
                              onClick={() => setClearHistoryConfirm(true)}
                            >
                              Clear history
                            </Button>
                            
                            </>
                          ) : null}
                          {props.voicePorts ? (
                            <>
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                data-testid="voice-call-start"
                                data-preferred-dial={preferredDial === "voice" ? "true" : "false"}
                                disabled={callBusy}
                                onClick={() => {
                                  void onStartVoice("voice");
                                }}
                              >
                                Call
                              </Button>

                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                data-testid="voice-video-start"
                                data-preferred-dial={preferredDial === "video" ? "true" : "false"}
                                disabled={callBusy}
                                onClick={() => {
                                  void onStartVoice("video");
                                }}
                              >
                                Video
                              </Button>

                            </>
                          ) : null}
                        </div>
                      )}
                    />
                  ) : (
            <header className="pt-peer-header" data-testid="pt-peer-header">

                    <div className="pt-peer-header-main">
              <strong data-testid="peer-thread-title">{activeConversation.peerLabel}</strong>
              <PresenceLabelSurface
                label={peerPresence.label}
                tone={peerPresence.tone}
              />
              <span className="muted" data-testid="peer-thread-sub">{shortPeerLabel(activeConversation.id)}</span>
              </div>
                    <div className="pt-peer-call-actions">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="message-thread-refresh"
                        disabled={busy}
                        onClick={() => {
                          void (async () => {
                            try {
                              await refreshThread(activeConversation.id);
                              setStatusLine("Thread refreshed · ≠ delivered invent · Soft L3 Fixed not claimed");
                            } catch (error) {
                              setStatusLine(error instanceof Error ? error.message : "Refresh failed");
                            }
                          })();
                        }}
                      >
                        Refresh thread
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="message-thread-load-older"
                        disabled={busy || thread.length === 0}
                        onClick={() => {
                          void (async () => {
                            try {
                              await loadOlderThread(activeConversation.id);
                              setStatusLine(
                                "Loaded older · Soft L3 invent not claimed · ≠ delivered invent",
                              );
                            } catch (error) {
                              setStatusLine(error instanceof Error ? error.message : "Load older failed");
                            }
                          })();
                        }}
                      >
                        Load older
                      </Button>
                      
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-pin-conversation"
                        disabled={busy}
                        onClick={onTogglePin}
                      >
                        {isConversationPinned(settingsProfileId, activeConversation.id)
                          ? "Unpin"
                          : "Pin"}
                      </Button>
                                            
<Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-mute-toggle"
                        disabled={busy}
                        onClick={onToggleMute}
                      >
                        {isConversationMuted(settingsProfileId, activeConversation.id)
                          ? "Unmute"
                          : "Mute"}
                      </Button>
                                            
<Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-archive-toggle"
                        disabled={busy}
                        onClick={onToggleArchive}
                      >
                        {isConversationArchived(settingsProfileId, activeConversation.id)
                          ? "Unarchive"
                          : "Archive"}
                      </Button>
                                            
<Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-unread-toggle"
                        disabled={busy}
                        onClick={onToggleUnread}
                      >
                        {isConversationUnread(settingsProfileId, activeConversation.id)
                          ? "Mark read"
                          : "Mark unread"}
                      </Button>
                                            
<Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-export-thread"
                        disabled={busy}
                        onClick={onExportThread}
                      >
                        Export
                      </Button>
                                            
<Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-export-starred"
                        disabled={busy}
                        onClick={onExportStarred}
                      >
                        Export starred
                      </Button>
                                            
<Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-clear-stars"
                        disabled={busy || starredIds.length === 0}
                        onClick={onClearAllStars}
                      >
                        Clear stars ({starredIds.length})
                      </Button>
                                            
<Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-relative-time"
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
                        data-testid="chats-jump-latest"
                        disabled={busy}
                        onClick={onJumpToLatest}
                      >
                        Latest
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-starred-only"
                        data-active={showStarredOnly ? "true" : "false"}
                        disabled={busy}
                        onClick={() => setShowStarredOnly((value) => !value)}
                      >
                        {showStarredOnly ? "Show all" : "Starred only"}
                      </Button>
                      
                      {props.ports.clearLocalHistory ? (
                        <><Button
                          type="button"
                          size="sm"
                          variant="outline"
                          data-testid="chats-clear-history"
                          disabled={busy}
                          onClick={() => setClearHistoryConfirm(true)}
                        >
                          Clear history
                        </Button>
                        </>
                      ) : null}
                          {props.voicePorts ? (
                            <>
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                data-testid="voice-call-start"
                                data-preferred-dial={preferredDial === "voice" ? "true" : "false"}
                                disabled={callBusy}
                                onClick={() => {
                                  void onStartVoice("voice");
                                }}
                              >
                                Call
                              </Button>

                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                data-testid="voice-video-start"
                                data-preferred-dial={preferredDial === "video" ? "true" : "false"}
                                disabled={callBusy}
                                onClick={() => {
                                  void onStartVoice("video");
                                }}
                              >
                                Video
                              </Button>

                            </>
                          ) : null}
                    </div>
            </header>
                  )
                ) : null}
                {activeConversation ? (
                  <>
                    <ThreadPinnedBannerSurface
                      label={formatThreadPinnedBannerLabel(
                        isConversationPinned(settingsProfileId, activeConversation.id),
                      )}
                      onUnpin={
                        isConversationPinned(settingsProfileId, activeConversation.id)
                          ? onTogglePin
                          : undefined
                      }
                      unpinBusy={busy}
                    />
                    <ThreadMutedBannerSurface
                      label={formatThreadMutedBannerLabel(
                        isConversationMuted(settingsProfileId, activeConversation.id),
                      )}
                      onUnmute={
                        isConversationMuted(settingsProfileId, activeConversation.id)
                          ? onToggleMute
                          : undefined
                      }
                      unmuteBusy={busy}
                    />
                    <ThreadArchivedBannerSurface
                      label={formatThreadArchivedBannerLabel(
                        isConversationArchived(settingsProfileId, activeConversation.id),
                      )}
                      onUnarchive={
                        isConversationArchived(settingsProfileId, activeConversation.id)
                          ? onToggleArchive
                          : undefined
                      }
                      unarchiveBusy={busy}
                    />
                    <ThreadMarkedUnreadBannerSurface
                      label={formatThreadMarkedUnreadBannerLabel(
                        isConversationUnread(settingsProfileId, activeConversation.id),
                      )}
                      onMarkRead={
                        isConversationUnread(settingsProfileId, activeConversation.id)
                          ? onToggleUnread
                          : undefined
                      }
                      markReadBusy={busy}
                    />
                  </>
                ) : null}
                {activeConversation && clearHistoryConfirm ? (
                  <div
                    className="pt-quarantine-confirm"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="chats-clear-history-title"
                    data-testid="chats-clear-history-confirm"
                  >

                    <h3 id="chats-clear-history-title" data-testid="chats-clear-history-confirm-title">Clear local history?</h3>
                    <p className="muted" data-testid="chats-clear-history-confirm-body">
                      Removes messages for “{activeConversation.peerLabel}” on this device only.
                      Soft L3 invent not claimed · peer remote wipe not claimed.
                    </p>
                    <div className="pt-quarantine-actions">
                      <Button
                        type="button"
                        size="sm"
                        data-testid="chats-clear-history-confirm-yes"
                        disabled={busy}
                        onClick={onConfirmClearHistory}
                      >
                        Confirm clear
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-clear-history-confirm-no"
                        disabled={busy}
                        onClick={() => setClearHistoryConfirm(false)}
                      >
                        Cancel
                      </Button>

                    </div>
                  </div>
                ) : null}
                {activeConversationId ? (
                  <>
                    <p className="muted" data-testid="chats-thread-list-count">
                      Messages: {visibleThread.length}
                      {" · local thread · Soft L3 invent not claimed · Continuity invent not claimed"}
                    </p>
                    </>
          ) : null}
          <ProductStatusStrip
            testId="starred-only-thread"
            label={showStarredOnly ? "Starred only" : "All messages"}
            actionLabel={showStarredOnly ? "Show all" : undefined}
            actionDisabled={busy}
            onAction={
              showStarredOnly
                ? () => {
                    setShowStarredOnly(false);
                    setStatusLine(
                      "Showing all messages · Soft L3 invent not claimed · ≠ star sync Pass",
                    );
                  }
                : undefined
            }
          />
          <ProductStatusStrip
            testId="relative-timestamps"
            label={relativeTimestamps ? "Relative timestamps" : "Clock timestamps"}
            actionLabel={relativeTimestamps ? "Clock time" : undefined}
            actionDisabled={busy}
            onAction={
              relativeTimestamps
                ? () => {
                    setRelativeTimestamps(false);
                    setStatusLine(
                      "Clock time · Soft L3 invent not claimed · ≠ clock sync Pass",
                    );
                  }
                : undefined
            }
          />
          <ProductStatusStrip
            testId="compact-density"
            label={compactUi ? "Compact density" : "Default density"}
            actionLabel={compactUi ? "Default density" : undefined}
            actionDisabled={busy}
            onAction={
              compactUi
                ? () => {
                    setCompactUi(false);
                    setStatusLine(
                      "Default density · Soft L3 invent not claimed · ≠ settings sync Pass",
                    );
                  }
                : undefined
            }
          />
          <div className="pt-messages-shell">
          <div
            ref={threadScrollRef}
            className="pt-messages"
            aria-live="polite"
            data-testid="message-thread"
            onScroll={onThreadScroll}
          >

            {threadEmptyVariant ? (
              <EmptyThreadView
                variant={threadEmptyVariant}
                      density={emptyDensity}
                onOpenTrust={threadEmptyVariant === "no-conversations" ? openTrust : undefined}
                      onOpenContinuity={
                        threadEmptyVariant === "no-conversations" && props.continuityPorts
                          ? openContinuity
                          : undefined
                      }
                      onSelectFirst={
                        threadEmptyVariant === "no-selection"
                          && (filteredConversations.length > 0 || conversations.length > 0)
                          ? selectFirstConversation
                          : undefined
                      }
                      onFocusComposer={
                        threadEmptyVariant === "empty-thread" ? focusComposer : undefined
                      }
                      onOpenFiles={
                        threadEmptyVariant === "empty-thread" && props.quarantinePorts
                          ? openFiles
                          : undefined
                      }
              />
            ) : (
                    <>
                      {threadChromeItems.map((item) => {
                        if (item.kind === "day") {
                          return (
                            <ThreadChromeSeparatorView
                              key={item.key}
                              kind="day"
                              label={item.label}
                              sticky
                            />
                          );
                        }
                        if (item.kind === "unread") {
                          return (
                            <UnreadDividerSurface
                              key={item.key}
                              label="New messages"
                              messageId={firstUnreadMessageId ?? undefined}
                              sticky
                            />
                          );
                        }
                        const message = item.message;
                        const chipId = message.attachment?.quarantineItemId.trim().toLowerCase();
                        return (
                <MessageBubbleSurface
                  key={item.key}
                  id={message.id}
                  body={message.body}
                  direction={message.direction}
                  deliveryStatus={message.deliveryStatus}
                  sentAtUnixMs={message.sentAtUnixMs}
                          timestampMode={relativeTimestamps ? "relative" : "clock"}
                          density={chatDensity}
                          highlighted={highlightMessageId === message.id}
                          editedAtUnixMs={message.editedAtUnixMs}
                          attachmentChip={message.attachment && chipId
                            ? {
                              fileName: message.attachment.fileName,
                              quarantineItemId: chipId,
                              localAvailable: localCasIds.has(chipId),
                              fetchEnabled: Boolean(props.casBlobTransport),
                              fetchBusy: fetchingCasId === chipId,
                              onFetch: () => {
                                void onFetchCasBlob(message);
                              },
                            }
                            : undefined}
                          onReplyCue={() => {
                            onReplyCue(message);
                          }}
                          onRetryFailedSend={
                            message.direction === "out" && message.deliveryStatus === "failed"
                              ? () => {
                                setDraft(message.body);
                                setStatusLine(
                                  "Retry draft loaded · Soft L3 invent not claimed · ≠ delivered invent · ≠ Continuity invent",
                                );
                                focusComposer();
                              }
                              : undefined
                          }
                          retryFailedSendBusy={busy}
                          starred={starredIds.includes(message.id)}
                          onToggleStar={() => {
                            onToggleStar(message.id);
                          }}
                          reactions={reactionStore[message.id] ?? {}}
                          onToggleReaction={(emoji) => {
                            onToggleReaction(message.id, emoji);
                          }}
                          reactionPickerOpen={reactionPickerMessageId === message.id}
                          onToggleReactionPicker={() => {
                            setReactionPickerMessageId((prev) => (
                              prev === message.id ? null : message.id
                            ));
                          }}
                          onCopyPlaintext={() => {
                            onCopyMessagePlaintext(message.body);
                          }}
                          onDeleteLocal={props.ports.deleteLocalMessage
                            ? () => onDeleteLocalMessage(message.id)
                            : undefined}
                          deleteLocalBusy={busy}
                          onEditLocal={
                            props.ports.editLocalMessage
                            && message.direction === "out"
                              ? () => onEditLocalMessage(message)
                              : undefined
                          }
                          editLocalBusy={busy}
                        />
                        );
                      })}
                      <div
                        ref={threadEndRef}
                        data-testid="message-thread-end"
                        aria-hidden
                      />

                    </>
            )}
          </div>
          <ThreadJumpChipStack>
            {firstUnreadMessageId && !threadEmptyVariant ? (
              <JumpToFirstUnreadSurface
                onJump={onJumpToFirstUnread}
                disabled={busy}
              />
            ) : null}
            {!nearThreadBottom && !threadEmptyVariant ? (
              <JumpToLatestSurface
                onJump={onJumpToLatest}
                disabled={busy}
              />
            ) : null}
          </ThreadJumpChipStack>
          </div>

                {activeConversationId ? (
                  <div className="auth-field" data-testid="chats-thread-note-panel">

                    <label className="muted" htmlFor="chats-thread-note" data-testid="chats-thread-note-label">
                      Local note
                    </label>
                    <ProductStatusStrip
                      testId="thread-note-saved"
                      label={threadNoteDraft.trim() ? "Note saved locally" : "No local note"}
                      actionLabel={threadNoteDraft.trim() ? "Clear note" : undefined}
                      actionDisabled={busy}
                      onAction={
                        threadNoteDraft.trim() && activeConversationId
                          ? () => {
                              if (!activeConversationId) {
                                return;
                              }
                              clearThreadNote(settingsProfileId, activeConversationId);
                              setThreadNoteDraft("");
                              setNoteScopeIds(listThreadNoteScopeIds(settingsProfileId));
                              setStatusLine(
                                "Note cleared locally · Soft L3 invent not claimed · ≠ note sync Pass · ≠ Continuity invent",
                              );
                            }
                          : undefined
                      }
                    />
                    <input
                      id="chats-thread-note"
                      type="text"
                      data-testid="chats-thread-note"
                      value={threadNoteDraft}
                      onChange={(event) => setThreadNoteDraft(event.target.value)}
                      placeholder="Sticky note on this device…"
                      disabled={busy}
                      spellCheck={false}
                    />
                    <span className="sr-only" data-testid="chats-thread-note-placeholder">Sticky note on this device…</span>
                    <div className="auth-actions">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid="chats-thread-note-save"
                        disabled={busy}
                        onClick={onSaveThreadNote}
                      >
                        Save note
                      </Button>

                    </div>
                  </div>
                ) : null}
          <TypingIndicatorSurface
            label={formatTypingIndicatorLabel(peerTypingLabel)}
          />
          <ComposerDock safeBottom={narrowPane === "thread"}>
          <ComposerView
            draft={draft}
                  onDraftChange={(value) => {
                    setDraft(value);
                    if (activeConversationId && !editingMessageId) {
                      // F1c — ports-first draft persist · ≠ draft sync Pass.
                      const conversationId = activeConversationId;
                      void persistComposerDraftViaPorts(
                        props.productSignalsPorts,
                        settingsProfileId,
                        conversationId,
                        value,
                      ).then(() => {
                        setDraftScopeIds((prev) => {
                          const has = prev.includes(conversationId);
                          if (value.trim()) {
                            return has ? prev : [...prev, conversationId];
                          }
                          return has ? prev.filter((id) => id !== conversationId) : prev;
                        });
                      }).catch(() => undefined);
                      // B5w — local typing ownership · ≠ peer typing sync Pass.
                      if (props.productSignalsPorts) {
                        void props.productSignalsPorts.setTyping({
                          conversationId,
                          isTyping: value.trim().length > 0,
                        }).catch(() => undefined);
                      }
                    }
                  }}
            onSend={onSend}
            disabled={!activeConversationId}
            busy={busy}
            placeholder={editingMessageId
              ? "Edit local message…"
              : (privateTrustFace ? "Message (T3 sealed)…" : "Message…")}
            statusLine={statusLine}
                  onStatusLineChange={setStatusLine}
                  density={chatDensity}
                  safeBottom={narrowPane === "thread"}
                  editingMessageId={editingMessageId}
                  onClearEditing={onClearEditing}
                  replyCue={editingMessageId
                    ? null
                    : (replyCue
                      ? {
                        messageId: replyCue.messageId,
                        snippet: truncateReplySnippet(replyCue.body),
                      }
                      : null)}
                  onClearReplyCue={() => {
                    setReplyCue(null);
                    setStatusLine(
                      "Reply cue cleared · Soft L3 invent not claimed · ≠ multiparty reply Pass",
                    );
                  }}
                  onAttachClick={props.quarantinePorts ? onAttachClick : undefined}
                  attachDisabled={!props.quarantinePorts || busy}
                  pendingAttachments={pendingAttachments.map((row) => ({
                    id: row.id,
                    fileName: row.file.name,
                    mimeType: row.file.type || "application/octet-stream",
                    previewUrl: row.previewUrl,
                  }))}
                  onRemovePendingAttachment={
                    props.quarantinePorts ? onRemovePendingAttachment : undefined
                  }
                  onFlushPendingAttachments={
                    props.quarantinePorts ? onFlushPendingAttachments : undefined
                  }
                  onClearPendingAttachments={
                    props.quarantinePorts && pendingAttachments.length > 0
                      ? () => {
                          setPendingAttachments((prev) => {
                            for (const row of prev) {
                              URL.revokeObjectURL(row.previewUrl);
                            }
                            return [];
                          });
                          setStatusLine(
                            "Staged files cleared · Soft L3 invent not claimed · ≠ media upload Pass",
                          );
                        }
                      : undefined
                  }
                  transportStatus={composerTransportStatus}
                  onInsertEmoji={(emoji) => {
                    const next = insertComposerQuickEmoji({ draft, emoji });
                    setDraft(next);
                    if (activeConversationId) {
                      const conversationId = activeConversationId;
                      void persistComposerDraftViaPorts(
                        props.productSignalsPorts,
                        settingsProfileId,
                        conversationId,
                        next,
                      ).then(() => {
                        if (next.trim()) {
                          setDraftScopeIds((prev) => (
                            prev.includes(conversationId) ? prev : [...prev, conversationId]
                          ));
                        }
                      }).catch(() => undefined);
                    }
                    setStatusLine(
                      "Emoji inserted locally · Soft L3 invent not claimed · ≠ reaction sync Pass",
                    );
                  }}
                  savedDraft={Boolean(activeConversationId && draft.trim())}
                  onClearSavedDraft={
                    activeConversationId && draft.trim()
                      ? () => {
                          if (!activeConversationId) {
                            return;
                          }
                          const conversationId = activeConversationId;
                          void clearComposerDraftViaPorts(
                            props.productSignalsPorts,
                            settingsProfileId,
                            conversationId,
                          );
                          setDraft("");
                          setDraftScopeIds((prev) => prev.filter((id) => id !== conversationId));
                          setStatusLine(
                            "Draft cleared locally · Soft L3 invent not claimed · ≠ draft sync Pass · ≠ Continuity invent",
                          );
                        }
                        : undefined
                  }
                />
          </ComposerDock>
                {props.quarantinePorts ? (
                  <>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      className="sr-only"
                      data-testid="quarantine-file-input"
                      onChange={(event) => {
                        onStagePendingFiles(event.target.files);
                      }}
                    />
                    <Suspense fallback={PthSuspenseFallback}>
                        <QuarantinePanel
                          ports={props.quarantinePorts}
                          items={quarantineItems}
                          onItemsChanged={refreshQuarantine}
                          variant="thread"
                          demoFace={props.demoFace}
                          onSendToChat={
                            props.ports.sendQuarantineAttachment
                              ? onSendQuarantineToChat
                              : undefined
                          }
                          sendToChatDisabled={!activeConversationId || busy}
                          casBlobTransport={props.casBlobTransport}
                          onEmptyPrimaryAction={openFiles}
                        />
                      </Suspense>
                  </>
                ) : null}
              </ThreadColumnFrame>
              ) : null}
            </ResponsiveShellFrame>
          </MessengerShellLayout>
        ) : null}
      </div>

      <div className="auth-actions">
        <p
          className="pt-delivery-honesty pt-shell-honesty"
          data-testid="pt-delivery-honesty"
          data-lab-soak-panel="true"
          data-obscur-visual="hfr2"
        >
          {REMASTER_SHELL_HONESTY} · Home ACK accepted ≠ delivered
        </p>

      </div>

      {voiceStatus && voiceStatus.phase !== "idle" ? (
        <Suspense fallback={PthSuspenseFallback}>
          <VoiceDock
            status={voiceStatus}
            localStream={props.voicePorts?.getLocalStream() ?? null}
            remoteStream={props.voicePorts?.getRemoteStream() ?? null}
            onAccept={() => {
              void props.voicePorts?.acceptIncoming();
            }}
            onDecline={() => {
              void props.voicePorts?.declineIncoming();
            }}
            onEnd={() => {
              void props.voicePorts?.endCall();
            }}
            onMuteAudio={(muted) => {
              props.voicePorts?.setLocalAudioMuted(muted);
            }}
            onMuteVideo={(muted) => {
              props.voicePorts?.setLocalVideoMuted(muted);
            }}
          />
        </Suspense>
      ) : null}
    </section>
  );
}
