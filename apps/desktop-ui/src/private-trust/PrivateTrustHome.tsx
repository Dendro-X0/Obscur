import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import {
  isPrivateTrustComposeFace,
  privateTrustComposeTransportCopy,
  type PrivateTrustProtocolId,
} from "@obscur/private-trust-engine";
import type { AccountSpineSyncPorts } from "../account-sync/ports";
import type { ContinuityPorts } from "../continuity/ports";
import { LAB_AUTH_DOOR_DEFAULTS } from "../auth/lab-device-unlock-port";
import {
  HUMAN_FIRST_HFR8_COMPOSER_PLACEHOLDER,
} from "../human-first-remaster-hfr8";
import {
  HUMAN_FIRST_HFR9_SHELL_LEDES,
  HUMAN_FIRST_HFR9_SHELL_TITLES,
} from "../human-first-remaster-hfr9";
import { HUMAN_FIRST_HFR11_STAMP } from "../human-first-remaster-hfr11";
import { HUMAN_FIRST_HFR12_STAMP } from "../human-first-remaster-hfr12";
import { HUMAN_FIRST_HFR13_STAMP } from "../human-first-remaster-hfr13";
import { HUMAN_FIRST_HFR14_STAMP } from "../human-first-remaster-hfr14";
import {
  applyInboundGroupInviteConsent,
  applyInboundGroupLifecycle,
  applyInboundGroupThreadMsg,
  isGroupInviteConsentPlaintext,
  isGroupThreadMsgPlaintext,
  type JoinedGroupRow,
  type JoinedGroupsPorts,
  type RemasterMultipartyWire,
} from "../groups";
import { isTrustLifecyclePlaintext } from "../trust/trust-lifecycle-notify";
import type { NetworkDirectoryScopeId } from "../network-visual-donor-wave1";
import { ProductDoors, type ProductDoorId } from "../product/ProductDoors";
import type { QuarantineItem, QuarantinePorts } from "../quarantine";
import { REMASTER_SHELL_HONESTY } from "../remaster-honesty-copy";
import type { ConfiguredRelayUrlsPorts } from "../settings/configured-relay-urls-ports";
import type { DmTombstonesPorts } from "../settings/dm-tombstones-ports";
import type { DrSessionMetaPorts } from "../settings/dr-session-meta-ports";
import type { OutboxDuePorts } from "../settings/outbox-due-ports";
import type { PeerSignalsWirePorts, ProductSignalsPorts } from "../product-signals";
import type { ReactionSyncPorts } from "../reaction-sync";
import type { ProfileWipePorts } from "../settings/profile-wipe-ports";
import type { RelayCheckpointsPorts } from "../settings/relay-checkpoints-ports";
import { REMASTER_OPEN_GROUPS_DOOR_EVENT } from "../groups/open-groups-door-event";
import { REMASTER_OPEN_SETTINGS_SECTION_EVENT } from "../settings/open-settings-section-event";
import { REMASTER_OPEN_FILES_DOOR_EVENT } from "../storage/open-files-door-event";
import { REMASTER_OPEN_CONTINUITY_DOOR_EVENT } from "../continuity/open-continuity-door-event";
import { dispatchRemasterOpenSettingsSection } from "../settings/open-settings-section-event";
import { REMASTER_OPEN_TRUST_DOOR_EVENT } from "../trust/open-trust-door-event";
import { readViteIdentityRecord } from "../auth/vite-passphrase-device-unlock";
import { readSessionSigningKey } from "../auth/session-signing-key";
import { publishDiscoveryRelayFace } from "../discovery/discovery-relay-face-dr1";
import {
  publishSelfFriendCodeDeviceClaim,
  startFriendCodeDeviceClaimBus,
} from "../settings/friend-code-device-claims";
import {
  isViteSettingsCompactUi,
  readViteSettingsResidue,
  viteSettingsDisplayName,
  VITE_SETTINGS_RESIDUE_CHANGED_EVENT,
} from "../settings/vite-settings-residue";
import { applyRemasterThemeFromResidue } from "../shell/remaster-theme";
import { RemasterConfirmDialog } from "../shell/RemasterConfirmDialog";
import {
  RemasterDoorPanelSkeleton,
  RemasterPanelSuspenseSkeleton,
  RemasterSettingsPanelSkeleton,
} from "../shell/RemasterLoadingSkeletons";
import { MediaDeviceConsentDialog } from "../shell/MediaDeviceConsentDialog";
import { toast } from "@dweb/ui-kit/toast";
import {
  GA1D_STAMP,
  presentLastSeenLabel,
  presentTypingIndicatorLabel,
} from "../ga1d-typing-presence-chrome";
import { TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP } from "../typing-presence-delivery-polish-wave1";
import { useRemasterI18n } from "../i18n";
import {
  indexDmThreadIntoLabSearch,
} from "../search/lab-message-search-live-index";
import type { MessageSearchHit, MessageSearchPorts } from "../search/message-search-ports";
import type { VaultMediaIndexPorts } from "../storage";
import { VaultPreviewDoor } from "../storage/VaultPreviewDoor";
import { hydrateThreadAttachmentPreviews } from "../donor/hydrate-thread-attachment-previews";
import { MediaGalleryOverlayView } from "../donor/MediaGalleryOverlayView";
import {
  collectThreadMediaGalleryItems,
  findThreadMessageIdForAttachment,
} from "./collect-thread-media-gallery-items";
import { STRANGER_FIRST_IMPRESSION_WAVE2_STAMP } from "../stranger-first-impression-wave2";
import {
  demoteChatsInventLaundry,
  STRANGER_FIRST_IMPRESSION_WAVE9_STAMP,
} from "../stranger-first-impression-wave9-chats";
import { decodeDeleteWireV1 } from "./delete-wire-v1";
import { decodeEditWireV1 } from "./edit-wire-v1";
import { applyLocalMessageEdits, writeLocalMessageEdit } from "./local-message-edits";
import { decodePeerSignalsWireV1 } from "./peer-signals-wire-v1";
import { decodeReactionWireV1 } from "./reaction-wire-v1";

/** LH1 — door panels load on demand · auth/messenger shell stays lighter. */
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
const NetworkDoor = lazy(async () => {
  const mod = await import("../network/NetworkDoor");
  return { default: mod.NetworkDoor };
});
const DiscoveryDoor = lazy(async () => {
  const mod = await import("../discovery/DiscoveryDoor");
  return { default: mod.DiscoveryDoor };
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
  <RemasterDoorPanelSkeleton
    className="product-door-suspense"
    testId="product-door-suspense"
    label="Loading door"
  />
);
const SettingsSuspenseFallback = (
  <RemasterSettingsPanelSkeleton
    className="product-door-suspense"
    testId="settings-door-suspense"
    label="Loading settings"
  />
);
const PthSuspenseFallback = (
  <RemasterPanelSuspenseSkeleton
    className="pth-panel-suspense"
    testId="pth-panel-suspense"
    label="Loading"
  />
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
import { ConnectionProfilePanel } from "../trust/ConnectionProfilePanel";
import {
  isTrustHomeListState,
  isTrustedContactForDial,
  normalizePeerPubkey,
  resolvePeerDisplayLabel,
  shortPeerLabel,
  type TrustEdgeRow,
  type TrustPorts,
} from "../trust/ports";
import {
  ComposerDock,
  ConversationListActiveScopeSummarySurface,
  ConversationListScopeBar,
  ConversationListSectionHeader,
  ConversationRowSurface,
  formatConversationRowPresenceDetail,
  MessageBubbleSurface,
  MessagingListFooterSurface,
  ResponsiveShellFrame,
  SidebarListChromeView,
  ThreadArchivedBannerSurface,
  ThreadChromeSeparatorView,
  ThreadColumnFrame,
  ThreadHeaderBar,
  ThreadHistorySearchSurface,
  ThreadJumpChipStack,
  ThreadMarkedUnreadBannerSurface,
  ThreadMutedBannerSurface,
  ThreadPinnedBannerSurface,
  TypingIndicatorSurface,
  JumpToFirstUnreadSurface,
  JumpToLatestSurface,
  UnreadDividerSurface,
  mapPrivateTrustRowToConversationViewProps,
  matchThreadHistorySearch,
  ShellNavIcon,
  type SidebarChatListMode,
  type SidebarListChromeTab,
  type ThreadHistorySearchHit,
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
  formatPublicRelayOnlyDmSendStatus,
  formatLastSeenLabel,
  insertComposerQuickEmoji,
  scrollMessageIntoView,
  formatThreadArchivedBannerLabel,
  formatThreadMarkedUnreadBannerLabel,
  formatThreadMutedBannerLabel,
  formatThreadPinnedBannerLabel,
  buildConversationListScopeChips,
  formatConversationListActiveScopeSummary,
  ChatsThreadHeaderActions,
  ProductStatusStrip,
  useNarrowMessengerBackNavigation,
  useNarrowViewport,
} from "./chrome/product-shell";
/** Direct import — Vite product-shell re-export of TriageInboxView was dropping (blank shell). */
import { TriageInboxView } from "./chrome/TriageInboxView";
import {
  isTypingTarget,
  stepConversationSelection,
} from "./chrome/step-conversation-selection";
import {
  fetchPeerCasBlobIntoQuarantine,
  type CasBlobTransport,
} from "./cas-blob-ports";
import { CAS_BLOB_INGESTED_EVENT } from "./attach-cross-window-cas-blob";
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
  getMessageReactions,
  listMessageReactionsStore,
  toggleMessageReaction,
  writeMessageReactionsMap,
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
import {
  applyMessageOpenedPeerSeeds,
  mergePrivateTrustHomeList,
} from "./merge-private-trust-home-list";
import { S1_THREAD_PAGE_LIMIT, S1_VISUAL_STAMP } from "./s1-dm-budgets";
import { subscribeTrustedPeerDmCarrier } from "./attach-trusted-peer-dm-carrier";
import type { DmCarrierPort } from "./broadcast-channel-dm-carrier";
import type { DmCarrierMessage } from "./dm-carrier-codec";
import {
  isTrustCrmCarrierBody,
  subscribeDmCarrierTrustCrm,
} from "./dm-carrier-trust-crm";
import { resolveRemasterNostrRelayUrls } from "./remaster-nostr-relay-urls";
import type { RemasterNostrWire } from "./remaster-nostr-wire";
import type {
  PrivateTrustConversationRow,
  PrivateTrustHomePorts,
  PrivateTrustMessageRow,
} from "./ports";
import { refreshUnreadIds } from "./refresh-unread-ids";
import {
  filterConversationsForChatsLane,
  partitionTrustSidebarEdges,
} from "./trust-sidebar-lanes";

/** MP1 — product protocol chips · Matrix remaster face (cleartext HS · ≠ Olm). */
const PROTOCOL_CHIPS: ReadonlyArray<Readonly<{ id: PrivateTrustProtocolId; label: string }>> = [
  { id: "private_dc", label: "Private DC" },
  { id: "nostr", label: "Nostr" },
  { id: "matrix", label: "Matrix" },
];

export type PrivateTrustHomeProps = Readonly<{
  ports: PrivateTrustHomePorts;
  trustPorts?: TrustPorts;
  /**
   * Remaster same-origin dual-profile DM carrier (BroadcastChannel).
   * Trusted ingest only · ≠ Nostr auto-contact · Soft L3 invent false.
   */
  dmCarrier?: DmCarrierPort | null;
  /** Remaster Obscur-Nostr public-relay wire · subscribe when face is nostr. */
  nostrWire?: RemasterNostrWire | null;
  continuityPorts?: ContinuityPorts;
  /** AS4b — Plane A account-state sync · claimable false. */
  accountSyncPorts?: AccountSpineSyncPorts;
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
  /** RSP1b — remaster reaction peer publish/hydrate · ≠ reaction sync Pass. */
  reactionSyncPorts?: ReactionSyncPorts;
  /** TPS1b — remaster peer typing/presence/delivery wire · ≠ sync Pass. */
  peerSignalsWirePorts?: PeerSignalsWirePorts;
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
  const { t } = useRemasterI18n();
  /** SFI9 — stranger face demotes Soft L3 / sync-Pass invent laundry in status lines. */
  const strangerFace = props.demoFace === true;
  const [protocolId, setProtocolId] = useState<PrivateTrustProtocolId>(() => (
    props.ports.resolveProtocolId()
  ));
  const [conversations, setConversations] = useState<ReadonlyArray<PrivateTrustConversationRow>>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [thread, setThread] = useState<ReadonlyArray<PrivateTrustMessageRow>>([]);
  const [draft, setDraft] = useState("");
  /** F1b — device-local edit mode · ≠ edit sync Pass. */
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [statusLine, setStatusLineRaw] = useState<string | null>(null);
  const setStatusLine = useCallback((line: string | null) => {
    if (line === null) {
      setStatusLineRaw(null);
      return;
    }
    setStatusLineRaw(demoteChatsInventLaundry(line, strangerFace));
  }, [strangerFace]);
  const [busy, setBusy] = useState(false);
  /** R1 — chats primary; null door = chats surface. */
  const [activeDoor, setActiveDoor] = useState<ProductDoorId | null>(null);
  /** NVD1 — Network directory scope (Trust/Groups deep-links remap here). */
  const [networkScope, setNetworkScope] = useState<NetworkDirectoryScopeId>("people");
  const [networkScopeNonce, setNetworkScopeNonce] = useState(0);
  /** WS1 — TrustDoor listEdges cache invalidation after carrier CRM ingest. */
  const [crmEdgesRefreshRequestId, setCrmEdgesRefreshRequestId] = useState(0);
  /** Global Search is the single lookup page · Network Add / sealed paste hand off here. */
  const [searchLookupRequestId, setSearchLookupRequestId] = useState(0);
  const [searchLookupPasteSeed, setSearchLookupPasteSeed] = useState("");
  const openNetwork = useCallback((scope: NetworkDirectoryScopeId): void => {
    setNetworkScope(scope);
    setNetworkScopeNonce((value) => value + 1);
    setActiveDoor("network");
  }, []);
  const openGlobalSearch = useCallback((paste?: string): void => {
    setSearchLookupPasteSeed((paste ?? "").trim());
    setSearchLookupRequestId((value) => value + 1);
    setActiveDoor("search");
  }, []);
  /** @deprecated Prefer openGlobalSearch — kept for transitional Discovery callers. */
  const openAddContact = openGlobalSearch;
  /** PD1–PD6 / NVD1 — Settings / Network / Files / Continuity door deep-links. */
  useEffect(() => {
    const onOpenSettings = (): void => {
      setActiveDoor("settings");
    };
    const onOpenGroups = (): void => {
      openNetwork("groups");
    };
    const onOpenFiles = (): void => {
      setActiveDoor("files");
    };
    const onOpenTrust = (): void => {
      openNetwork("people");
    };
    const onOpenContinuity = (): void => {
      setActiveDoor("settings");
      dispatchRemasterOpenSettingsSection("continuity");
    };
    if (typeof window === "undefined") {
      return;
    }
    window.addEventListener(REMASTER_OPEN_SETTINGS_SECTION_EVENT, onOpenSettings);
    window.addEventListener(REMASTER_OPEN_GROUPS_DOOR_EVENT, onOpenGroups);
    window.addEventListener(REMASTER_OPEN_FILES_DOOR_EVENT, onOpenFiles);
    window.addEventListener(REMASTER_OPEN_TRUST_DOOR_EVENT, onOpenTrust);
    window.addEventListener(REMASTER_OPEN_CONTINUITY_DOOR_EVENT, onOpenContinuity);
    return () => {
      window.removeEventListener(REMASTER_OPEN_SETTINGS_SECTION_EVENT, onOpenSettings);
      window.removeEventListener(REMASTER_OPEN_GROUPS_DOOR_EVENT, onOpenGroups);
      window.removeEventListener(REMASTER_OPEN_FILES_DOOR_EVENT, onOpenFiles);
      window.removeEventListener(REMASTER_OPEN_TRUST_DOOR_EVENT, onOpenTrust);
      window.removeEventListener(REMASTER_OPEN_CONTINUITY_DOOR_EVENT, onOpenContinuity);
    };
  }, [openNetwork]);
  /** R65 — pending Groups room from search open hit. */
  const [pendingOpenGroupId, setPendingOpenGroupId] = useState<string | null>(null);
  const [pendingGroupHighlightEventId, setPendingGroupHighlightEventId] = useState<string | null>(null);
  const [listFilter, setListFilter] = useState("");
  /** U1 — donor sidebar tab (props-only chrome · ≠ Soft L3 invent). */
  const [sidebarListTab, setSidebarListTab] = useState<SidebarListChromeTab>("chats");
  /** Beta.7 Chat / Group segmented control · Group lists joined rooms (≠ Network invent). */
  const [sidebarChatListMode, setSidebarChatListMode] = useState<SidebarChatListMode>("chat");
  const [joinedGroupRows, setJoinedGroupRows] = useState<ReadonlyArray<JoinedGroupRow>>([]);
  /** JIT1 — Trust CRM edges for Requests / Junk triage lanes. */
  const [trustEdges, setTrustEdges] = useState<ReadonlyArray<TrustEdgeRow>>([]);
  const [quarantineItems, setQuarantineItems] = useState<ReadonlyArray<QuarantineItem>>([]);
  /** Content hashes present in local quarantine (for CAS Fetch chip). */
  const [localCasIds, setLocalCasIds] = useState<ReadonlySet<string>>(() => new Set());
  /** FFW2 — hydrated local attachment preview URLs · revoke on thread change. */
  const [threadAttachmentPreviews, setThreadAttachmentPreviews] = useState<
    Readonly<Record<string, string>>
  >({});
  const threadPreviewRevokeRef = useRef<(() => void) | null>(null);
  /** Dual-profile CAS auto-fetch attempts · avoid retry storms · ≠ Continuity invent. */
  const autoFetchAttemptedRef = useRef<Set<string>>(new Set());
  /** Stable active conversation for carrier inbound (edit sync) without resub storms. */
  const activeConversationIdRef = useRef<string | null>(null);
  activeConversationIdRef.current = activeConversationId;
  const [threadVaultPreview, setThreadVaultPreview] = useState<Readonly<{
    src: string;
    fileName: string;
    mimeType?: string | null;
  }> | null>(null);
  /** MGD1 — thread-scoped media gallery overlay. */
  const [threadMediaGalleryOpen, setThreadMediaGalleryOpen] = useState(false);
  const [fetchingCasId, setFetchingCasId] = useState<string | null>(null);
  const [voiceStatus, setVoiceStatus] = useState<VoiceCallStatus | null>(null);
  /** NFW3 — Connection Profile from thread · ≠ invent contacts. */
  const [threadProfilePeer, setThreadProfilePeer] = useState<string | null>(null);
  const [clearHistoryConfirm, setClearHistoryConfirm] = useState(false);
  /** HFR22 — media consent before outgoing dial · ≠ AV Pass invent. */
  const [mediaConsentCallType, setMediaConsentCallType] = useState<"voice" | "video" | null>(null);
  const settingsProfileId = props.profileId ?? LAB_AUTH_DOOR_DEFAULTS.profileId;
  /**
   * Cross-WebView friend-code claims + DR1 relay face publish.
   * Bus was missing from live PrivateTrustHome · Discovery stayed vanity_unresolved across windows.
   * ≠ Soft L3 invent · ≠ remote directory Pass.
   */
  useEffect(() => {
    let cancelled = false;
    let stopBus: (() => void) | null = null;
    const readSelfClaim = () => {
      const residue = readViteSettingsResidue(settingsProfileId);
      const pubkey = (
        residue.boundIdentityPublicKeyHex
        || readViteIdentityRecord(settingsProfileId)?.publicKeyHex
        || ""
      ).trim().toLowerCase();
      const friendCode = residue.friendCode.trim().toUpperCase();
      if (!friendCode || pubkey.length < 8) {
        return null;
      }
      return {
        profileId: settingsProfileId,
        friendCode,
        pubkey,
        updatedAtUnixMs: Date.now(),
        ...(residue.displayName.trim() ? { displayName: residue.displayName.trim() } : {}),
        ...(residue.avatarUrl.trim() ? { avatarUrl: residue.avatarUrl.trim() } : {}),
      };
    };
    const publishSelf = (): void => {
      publishSelfFriendCodeDeviceClaim(
        settingsProfileId,
        readViteSettingsResidue,
        (id) => readViteIdentityRecord(id)?.publicKeyHex,
      );
      const residue = readViteSettingsResidue(settingsProfileId);
      const pubkey = (
        residue.boundIdentityPublicKeyHex
        || readViteIdentityRecord(settingsProfileId)?.publicKeyHex
        || ""
      ).trim().toLowerCase();
      if (
        pubkey.length === 64
        && residue.friendCode.trim()
        && readSessionSigningKey(settingsProfileId)
      ) {
        void publishDiscoveryRelayFace({
          profileId: settingsProfileId,
          publicKeyHex: pubkey,
          friendCode: residue.friendCode,
          displayName: residue.displayName,
          username: residue.username,
          description: residue.description,
          avatarUrl: residue.avatarUrl,
        }).catch(() => undefined);
      }
    };
    const onResidue = (): void => {
      if (!cancelled) {
        publishSelf();
      }
    };
    stopBus = startFriendCodeDeviceClaimBus({ readSelfClaim });
    publishSelf();
    window.addEventListener(VITE_SETTINGS_RESIDUE_CHANGED_EVENT, onResidue);
    return () => {
      cancelled = true;
      stopBus?.();
      window.removeEventListener(VITE_SETTINGS_RESIDUE_CHANGED_EVENT, onResidue);
    };
  }, [settingsProfileId]);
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
  /** Donor densify — in-thread Search Messages pill · ≠ cloud search invent. */
  const [threadHistoryQuery, setThreadHistoryQuery] = useState("");
  const [threadHistoryOpen, setThreadHistoryOpen] = useState(false);
  const [threadHistoryBusy, setThreadHistoryBusy] = useState(false);
  const [threadHistoryHits, setThreadHistoryHits] = useState<ReadonlyArray<ThreadHistorySearchHit>>([]);
  /** Narrow/mobile — briefly reveal Search Messages while scrolling the thread. */
  const [threadSearchScrollReveal, setThreadSearchScrollReveal] = useState(false);
  const threadSearchScrollRevealTimerRef = useRef<number | null>(null);
  /** U16 — presentational typing cue · ≠ typing sync Pass invent. */
  const [peerTypingLabel, setPeerTypingLabel] = useState<string | null>(null);
  /** U17 — presentational last-seen ms · ≠ presence sync Pass invent. */
  const [peerLastSeenAtMs, setPeerLastSeenAtMs] = useState<number | null>(null);
  /** List-row activity map · local getPresence crumbs · ≠ presence sync Pass. */
  const [presenceByConversationId, setPresenceByConversationId] = useState<
    Readonly<Record<string, number>>
  >({});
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
    setThreadHistoryQuery("");
    setThreadHistoryOpen(false);
    setThreadHistoryHits([]);
    setThreadSearchScrollReveal(false);
    if (threadSearchScrollRevealTimerRef.current != null) {
      window.clearTimeout(threadSearchScrollRevealTimerRef.current);
      threadSearchScrollRevealTimerRef.current = null;
    }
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
    // B5w / TPS1b — hydrate local + peer-bus presence · ≠ presence sync Pass.
    if (props.productSignalsPorts) {
      const conversationId = activeConversationId;
      const ports = props.productSignalsPorts;
      void (async () => {
        let prior: number | null = null;
        try {
          const ms = await ports.getPresence(conversationId);
          prior = typeof ms === "number" && ms > 0 ? ms : null;
        } catch {
          prior = null;
        }
        const stamp = Date.now();
        try {
          await ports.setPresence({
            peerOrConversationId: conversationId,
            lastSeenAtMs: stamp,
          });
        } catch {
          // Best-effort local stamp · ≠ presence sync Pass.
        }
        // Prefer prior last-seen for Viewed crumbs; fall back to this-open stamp.
        const resolved = prior ?? stamp;
        setPeerLastSeenAtMs(resolved);
        setPresenceByConversationId((prev) => (
          prev[conversationId] === resolved ? prev : { ...prev, [conversationId]: resolved }
        ));
      })();
    }
    if (props.peerSignalsWirePorts && activeConversationId) {
      const conversationId = activeConversationId;
      const selfPeer = settingsProfileId || "local";
      const now = Date.now();
      void props.peerSignalsWirePorts.publishPresence({
        peerOrConversationId: conversationId,
        lastSeenAtMs: now,
        fromPeerId: selfPeer,
      }).then(async () => {
        const peerMs = await props.peerSignalsWirePorts?.hydratePeerPresence({
          peerOrConversationId: conversationId,
          excludePeerId: selfPeer,
        });
        if (typeof peerMs === "number" && peerMs > 0) {
          setPeerLastSeenAtMs(peerMs);
          setPresenceByConversationId((prev) => (
            prev[conversationId] === peerMs ? prev : { ...prev, [conversationId]: peerMs }
          ));
        }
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
      applyRemasterThemeFromResidue(residue);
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
    /** Stranger face — no relay/carrier laundry under the composer. */
    if (strangerFace) {
      return null;
    }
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
      detail: "Configured relay list · dial unproven · ≠ delivered invent · ≠ live mesh Pass",
    };
  }, [configuredRelayCount, strangerFace, transportCopy]);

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

  const trustSidebarLanes = useMemo(
    () => partitionTrustSidebarEdges(trustEdges),
    [trustEdges],
  );

  const filteredConversations = useMemo(() => {
    const q = listFilter.trim().toLowerCase();
    const pinned = new Set(pinnedIds);
    const muted = new Set(mutedIds);
    const unread = new Set(unreadIds);
    const archived = new Set(archivedIds);
    const chatsLane = filterConversationsForChatsLane(conversations, trustEdges, {
      // Leave / remove must drop hex ghosts — CRM edge is membership, not port residue.
      requireCrmContact: protocolId !== "matrix" && Boolean(props.trustPorts),
    });
    const visible = showArchived
      ? chatsLane
      : chatsLane.filter((row) => !archived.has(row.id.trim().toLowerCase()));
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
    trustEdges,
    unreadIds,
    protocolId,
    props.trustPorts,
  ]);

  const conversationListSections = useMemo(
    () => partitionConversationListSections(filteredConversations, pinnedIds, {
      restLabel: "DIRECT MESSAGES",
    }),
    [filteredConversations, pinnedIds],
  );

  /** List densify — hydrate local last-seen for visible rows · ≠ presence sync Pass. */
  useEffect(() => {
    const ports = props.productSignalsPorts;
    if (!ports) {
      return;
    }
    const ids = filteredConversations.map((row) => row.id);
    if (ids.length === 0) {
      return;
    }
    let cancelled = false;
    void (async () => {
      const entries = await Promise.all(ids.map(async (id) => {
        try {
          const ms = await ports.getPresence(id);
          return typeof ms === "number" && ms > 0 ? [id, ms] as const : null;
        } catch {
          return null;
        }
      }));
      if (cancelled) {
        return;
      }
      setPresenceByConversationId((prev) => {
        let changed = false;
        const next: Record<string, number> = { ...prev };
        for (const entry of entries) {
          if (!entry) {
            continue;
          }
          const [id, ms] = entry;
          if (next[id] !== ms) {
            next[id] = ms;
            changed = true;
          }
        }
        return changed ? next : prev;
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [filteredConversations, props.productSignalsPorts]);

  /** Keep active peer last-seen mirrored into the list activity map. */
  useEffect(() => {
    if (!activeConversationId || typeof peerLastSeenAtMs !== "number" || peerLastSeenAtMs <= 0) {
      return;
    }
    setPresenceByConversationId((prev) => (
      prev[activeConversationId] === peerLastSeenAtMs
        ? prev
        : { ...prev, [activeConversationId]: peerLastSeenAtMs }
    ));
  }, [activeConversationId, peerLastSeenAtMs]);

  const refreshJoinedGroupRows = useCallback(async (): Promise<void> => {
    if (!props.joinedGroupsPorts) {
      setJoinedGroupRows([]);
      return;
    }
    try {
      setJoinedGroupRows(await props.joinedGroupsPorts.listJoined());
    } catch {
      setJoinedGroupRows([]);
    }
  }, [props.joinedGroupsPorts]);

  useEffect(() => {
    if (sidebarChatListMode === "group") {
      void refreshJoinedGroupRows();
    }
  }, [sidebarChatListMode, refreshJoinedGroupRows]);

  const filteredJoinedGroups = useMemo(() => {
    const q = listFilter.trim().toLowerCase();
    const rows = [...joinedGroupRows].sort((a, b) => b.joinedAtUnixMs - a.joinedAtUnixMs);
    if (!q) return rows;
    return rows.filter((row) => (
      row.name.toLowerCase().includes(q)
      || row.id.toLowerCase().includes(q)
      || row.kind.toLowerCase().includes(q)
    ));
  }, [joinedGroupRows, listFilter]);

  const onOpenSidebarGroup = useCallback((groupId: string): void => {
    const id = groupId.trim();
    if (!id) return;
    setPendingOpenGroupId(id);
    setPendingGroupHighlightEventId(null);
    openNetwork("groups");
  }, [openNetwork]);

  const onCreateSidebarGroup = useCallback((): void => {
    if (!props.joinedGroupsPorts || busy) return;
    setBusy(true);
    void (async () => {
      try {
        const row = await props.joinedGroupsPorts!.createJoined({ name: "New group" });
        await refreshJoinedGroupRows();
        setPendingOpenGroupId(row.id);
        openNetwork("groups");
        setStatusLine(
          "Created group · Soft L3 invent not claimed · ≠ multiparty sync Pass",
        );
      } catch (error) {
        setStatusLine(error instanceof Error ? error.message : "Create group failed");
      } finally {
        setBusy(false);
      }
    })();
  }, [busy, openNetwork, props.joinedGroupsPorts, refreshJoinedGroupRows]);

  const activeConversation = useMemo(() => (
    conversations.find((row) => row.id === activeConversationId) ?? null
  ), [conversations, activeConversationId]);

  /** Pending invite ≠ contact · Call/Video only after Accept (trusted|muted). */
  const activePeerTrustState = useMemo(() => {
    if (!activeConversation) {
      return null;
    }
    const peer = normalizePeerPubkey(activeConversation.id);
    return trustEdges.find((row) => normalizePeerPubkey(row.peerPubkey) === peer)?.state ?? null;
  }, [activeConversation, trustEdges]);
  const dialAllowed = !props.trustPorts || isTrustedContactForDial(activePeerTrustState);

  /** U17 / GA1d — props-driven presence label · empty until a port sets peerLastSeenAtMs. */
  const peerPresence = useMemo(
    () => formatLastSeenLabel(peerLastSeenAtMs, Date.now()),
    [peerLastSeenAtMs],
  );
  const peerPresenceLabel = presentLastSeenLabel(peerPresence, t);
  /** Donor densify — offline default when last-seen unset · ≠ presence sync Pass. */
  const headerPresenceLabel = peerPresenceLabel || t("messenger.presence.offline");
  const headerPresenceTone = peerPresenceLabel ? peerPresence.tone : "offline";
  const headerPresenceDetail = formatConversationRowPresenceDetail(peerPresence);
  const peerTypingPresented = presentTypingIndicatorLabel(peerTypingLabel, t);
  const ga1dActive = Boolean(peerPresenceLabel) || Boolean(peerTypingPresented);

  /**
   * Message-opened peers stick across refresh when native CRM list throws (Cut 3 /
   * lab Trust vs native home split) or muted peers are outside TRUST_HOME_LIST_STATES.
   * Soft L3 invent not claimed · ≠ invent contacts.
   */
  const messageOpenedPeersRef = useRef<Map<string, PrivateTrustConversationRow>>(new Map());

  const refreshConversations = useCallback(async () => {
    // Cut 3 / remaster: native CRM list may fail while lab Trust edges still hold peers.
    let rows: ReadonlyArray<PrivateTrustConversationRow> = [];
    try {
      rows = await props.ports.listConversations();
    } catch {
      rows = [];
    }

    // MP1 — Matrix rooms are HS-scoped · not Soft L3 Trust CRM edges.
    if (protocolId === "matrix" || !props.trustPorts) {
      setTrustEdges([]);
      const seeded = applyMessageOpenedPeerSeeds(rows, messageOpenedPeersRef.current);
      setConversations(seeded);
      setActiveConversationId((current) => {
        if (current && seeded.some((row) => normalizePeerPubkey(row.id) === normalizePeerPubkey(current))) {
          return current;
        }
        if (current && protocolId !== "matrix") {
          return current;
        }
        return narrowViewport ? null : (seeded[0]?.id ?? null);
      });
      return;
    }

    // K57 — ports keep membership; trust edges overlay labels + edge-only fill (no dual drop).
    let edges: Awaited<ReturnType<TrustPorts["listEdges"]>> = [];
    try {
      edges = await props.trustPorts.listEdges();
    } catch {
      edges = [];
    }
    setTrustEdges(edges);
    // Seed lab/native thread map for CRM home-list peers (residue boot ≠ wait for Accept).
    if (props.ports.ensurePeerConversation) {
      for (const edge of edges) {
        if (!isTrustHomeListState(edge.state)) {
          continue;
        }
        try {
          await props.ports.ensurePeerConversation(edge.peerPubkey);
        } catch {
          // Best-effort · merge still fills UI from edges
        }
      }
    }
    let portRows = rows;
    try {
      portRows = await props.ports.listConversations();
    } catch {
      portRows = rows;
    }
    const merged = mergePrivateTrustHomeList({ portRows, edges });
    const seeded = applyMessageOpenedPeerSeeds(merged, messageOpenedPeersRef.current);
    const mergedIds = new Set(seeded.map((row) => normalizePeerPubkey(row.id)));
    setConversations(seeded);
    setActiveConversationId((current) => {
      if (current && mergedIds.has(normalizePeerPubkey(current))) {
        return current;
      }
      return narrowViewport ? null : (seeded[0]?.id ?? null);
    });
  }, [props.ports, props.trustPorts, narrowViewport, protocolId]);

  const openMessageTrustedPeer = useCallback((peerPubkey: string): void => {
    const peer = peerPubkey.trim().toLowerCase();
    if (!peer) {
      return;
    }
    void (async () => {
      let ensureError: string | null = null;
      let seedLabel = shortPeerLabel(peer);
      let seedPreview = "trusted";
      try {
        if (props.ports.ensurePeerConversation) {
          await props.ports.ensurePeerConversation(peer);
        }
      } catch (error) {
        // Native lease miss must not trap Message — still open Chats if the peer is known.
        ensureError = error instanceof Error
          ? error.message
          : "Could not ensure chat · Soft L3 invent not claimed";
      }
      try {
        if (props.trustPorts) {
          const edges = await props.trustPorts.listEdges();
          const edge = edges.find((row) => normalizePeerPubkey(row.peerPubkey) === peer);
          if (edge) {
            seedLabel = resolvePeerDisplayLabel(peer, edge.displayLabel);
            seedPreview = edge.state;
          }
        }
      } catch {
        // Trust edges optional for seed label
      }
      const seedRow: PrivateTrustConversationRow = {
        id: peer,
        peerLabel: seedLabel,
        preview: seedPreview,
        updatedAtUnixMs: Date.now(),
      };
      messageOpenedPeersRef.current.set(peer, seedRow);
      try {
        await refreshConversations();
      } catch {
        // list can still paint from Message seed
      }
      setSidebarListTab("chats");
      setListFilter("");
      setConversations((current) => {
        if (current.some((row) => normalizePeerPubkey(row.id) === peer)) {
          return current;
        }
        return [seedRow, ...current];
      });
      setActiveDoor(null);
      setActiveConversationId(peer);
      setStatusLine(
        ensureError
          ? `${ensureError} · opened Chats for ${peer.slice(0, 8)}…`
          : null,
      );
    })();
  }, [props.ports, props.trustPorts, refreshConversations]);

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

  // Remaster dual-profile DM carrier — trusted ingest only · ≠ invent contacts.
  // Retry until live self exists (same race as CRM subscribe) · Soft L3 invent false.
  useEffect(() => {
    const carrier = props.dmCarrier;
    const trust = props.trustPorts;
    if (!carrier || !trust || !props.ports.persistT3Inbound) {
      return;
    }
    const readSelf = (): string => normalizePeerPubkey(
      props.selfPubkey
      || readViteIdentityRecord(settingsProfileId)?.publicKeyHex
      || readViteSettingsResidue(settingsProfileId).boundIdentityPublicKeyHex
      || "",
    );
    let attachedSelf = "";
    let stopDm: (() => void) | null = null;
    const onTrustedInbound = async (message: DmCarrierMessage): Promise<void> => {
      const peerEdit = decodeEditWireV1(message.body);
      if (peerEdit) {
        if (props.ports.applyPeerMessageEdit) {
          await props.ports.applyPeerMessageEdit({
            conversationId: message.fromPeerId,
            messageId: peerEdit.messageId,
            body: peerEdit.body,
            editedAtUnixMs: peerEdit.editedAtUnixMs,
          });
        } else {
          writeLocalMessageEdit(settingsProfileId, {
            messageId: peerEdit.messageId,
            conversationId: message.fromPeerId,
            body: peerEdit.body,
            editedAtUnixMs: peerEdit.editedAtUnixMs,
          });
        }
        await refreshConversations();
        const active = activeConversationIdRef.current;
        if (active && normalizePeerPubkey(active) === normalizePeerPubkey(message.fromPeerId)) {
          await refreshThread(active);
        }
        return;
      }
      const peerDelete = decodeDeleteWireV1(message.body);
      if (peerDelete) {
        await props.ports.applyPeerMessageDelete?.({
          conversationId: message.fromPeerId,
          messageId: peerDelete.messageId,
        });
        await refreshConversations();
        const active = activeConversationIdRef.current;
        if (active && normalizePeerPubkey(active) === normalizePeerPubkey(message.fromPeerId)) {
          await refreshThread(active);
        }
        return;
      }
      const peerReaction = decodeReactionWireV1(message.body);
      if (peerReaction && props.reactionSyncPorts) {
        await props.reactionSyncPorts.publishReaction({
          profileId: normalizePeerPubkey(message.fromPeerId) || message.fromPeerId,
          messageId: peerReaction.messageId,
          emoji: peerReaction.emoji,
          active: peerReaction.active,
          // Do not re-publish — inbound already crossed the carrier.
          conversationId: undefined,
        });
        const hydrated = await props.reactionSyncPorts.hydrateReactions(
          settingsProfileId,
          peerReaction.messageId,
        );
        await props.reactionSyncPorts.applyHydratedReactions(
          settingsProfileId,
          peerReaction.messageId,
          hydrated,
        );
        setReactionStore(
          writeMessageReactionsMap(settingsProfileId, peerReaction.messageId, hydrated),
        );
        return;
      }
      const peerSignal = decodePeerSignalsWireV1(message.body);
      if (peerSignal && props.peerSignalsWirePorts) {
        const fromPeer = normalizePeerPubkey(message.fromPeerId) || message.fromPeerId;
        // Dual-profile: receiver conversation key is the sender pubkey.
        if (peerSignal.kind === "typing") {
          await props.peerSignalsWirePorts.publishTyping({
            conversationId: fromPeer,
            isTyping: peerSignal.isTyping,
            fromPeerId: fromPeer,
            skipCarrier: true,
          });
          if (
            activeConversationIdRef.current
            && normalizePeerPubkey(activeConversationIdRef.current) === normalizePeerPubkey(fromPeer)
          ) {
            const typing = await props.peerSignalsWirePorts.hydratePeerTyping({
              conversationId: fromPeer,
              excludePeerId: settingsProfileId || "local",
            });
            setPeerTypingLabel(typing ? shortPeerLabel(fromPeer) : null);
          }
          return;
        }
        if (peerSignal.kind === "presence") {
          await props.peerSignalsWirePorts.publishPresence({
            peerOrConversationId: fromPeer,
            lastSeenAtMs: peerSignal.lastSeenAtMs,
            fromPeerId: fromPeer,
            skipCarrier: true,
          });
          if (
            activeConversationIdRef.current
            && normalizePeerPubkey(activeConversationIdRef.current) === normalizePeerPubkey(fromPeer)
          ) {
            setPeerLastSeenAtMs(peerSignal.lastSeenAtMs);
          }
          return;
        }
        if (peerSignal.kind === "delivery") {
          await props.peerSignalsWirePorts.publishDeliveryReceipt({
            messageEventId: peerSignal.messageEventId,
            fromPeerId: fromPeer,
            skipCarrier: true,
          });
          return;
        }
      }
      await receiveInboundAndRefresh({
        conversationId: message.fromPeerId,
        peerPubkey: message.fromPeerId,
        envelopes: [{
          envelope: message.body,
          eventId: message.clientMessageId,
        }],
      });
    };
    const attach = (): void => {
      const self = readSelf();
      if (!self || self === attachedSelf) {
        return;
      }
      stopDm?.();
      attachedSelf = self;
      stopDm = subscribeTrustedPeerDmCarrier({
        carrier,
        selfPeerId: self,
        trustPorts: trust,
        onTrustedInbound,
      });
    };
    attach();
    const timer = window.setInterval(attach, 750);
    const onVisible = (): void => {
      if (document.visibilityState === "visible") {
        attach();
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      stopDm?.();
    };
  }, [
    props.dmCarrier,
    props.selfPubkey,
    props.trustPorts,
    props.ports.persistT3Inbound,
    props.ports.applyPeerMessageEdit,
    props.ports.applyPeerMessageDelete,
    props.reactionSyncPorts,
    props.peerSignalsWirePorts,
    settingsProfileId,
    receiveInboundAndRefresh,
    refreshConversations,
    refreshThread,
  ]);

  // Obscur-Nostr public-relay inbound — trusted CRM only · ≠ invent contacts.
  useEffect(() => {
    if (protocolId !== "nostr" || !props.nostrWire || !props.trustPorts) {
      return;
    }
    const self = (props.selfPubkey ?? "").trim().toLowerCase();
    const sk = readSessionSigningKey(settingsProfileId);
    if (!self || !sk || !props.ports.persistT3Inbound) {
      return;
    }
    const relayUrls = resolveRemasterNostrRelayUrls(settingsProfileId);
    return props.nostrWire.subscribeInbound({
      selfPubkey: self,
      selfPrivateKeyHex: sk,
      relayUrls,
      onInbound: (message) => {
        void (async () => {
          let fromState: TrustEdgeRow["state"] | null = null;
          try {
            const edges = await props.trustPorts!.listEdges();
            fromState = edges.find(
              (row) => normalizePeerPubkey(row.peerPubkey) === message.fromPeerId,
            )?.state ?? null;
          } catch {
            fromState = null;
          }
          if (!isTrustedContactForDial(fromState)) {
            return;
          }
          await receiveInboundAndRefresh({
            conversationId: message.fromPeerId,
            peerPubkey: message.fromPeerId,
            envelopes: [{
              envelope: message.body,
              eventId: message.eventId,
            }],
          });
        })();
      },
    });
  }, [
    protocolId,
    props.nostrWire,
    props.selfPubkey,
    props.trustPorts,
    props.ports.persistT3Inbound,
    settingsProfileId,
    receiveInboundAndRefresh,
  ]);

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

  // Cross-window CAS push landed · refresh local availability without inventing Continuity Pass.
  useEffect(() => {
    const onIngested = () => {
      void refreshQuarantine();
      void refreshLocalCasIds();
    };
    window.addEventListener(CAS_BLOB_INGESTED_EVENT, onIngested);
    return () => {
      window.removeEventListener(CAS_BLOB_INGESTED_EVENT, onIngested);
    };
  }, [refreshQuarantine, refreshLocalCasIds]);

  // Inbound pointer without local bytes → auto Fetch when transport present (dual-profile sync).
  useEffect(() => {
    if (!props.quarantinePorts || !props.casBlobTransport) {
      return;
    }
    const missing = thread.filter((message) => {
      if (message.direction !== "in" || !message.attachment) {
        return false;
      }
      const id = message.attachment.quarantineItemId.trim().toLowerCase();
      return Boolean(id) && !localCasIds.has(id) && !autoFetchAttemptedRef.current.has(id);
    });
    if (missing.length === 0) {
      return;
    }
    let cancelled = false;
    void (async () => {
      for (const message of missing) {
        if (cancelled || !message.attachment) {
          return;
        }
        const id = message.attachment.quarantineItemId.trim().toLowerCase();
        autoFetchAttemptedRef.current.add(id);
        if (await props.quarantinePorts!.hasItem(id)) {
          continue;
        }
        await fetchPeerCasBlobIntoQuarantine({
          quarantine: props.quarantinePorts!,
          transport: props.casBlobTransport!,
          attachment: message.attachment,
        });
      }
      if (!cancelled) {
        await refreshLocalCasIds();
        await refreshQuarantine();
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [
    thread,
    localCasIds,
    props.quarantinePorts,
    props.casBlobTransport,
    refreshLocalCasIds,
    refreshQuarantine,
  ]);

  useEffect(() => {
    let cancelled = false;
    const ports = props.quarantinePorts;
    if (!ports || localCasIds.size === 0) {
      threadPreviewRevokeRef.current?.();
      threadPreviewRevokeRef.current = null;
      setThreadAttachmentPreviews({});
      return;
    }
    void (async () => {
      const hydrated = await hydrateThreadAttachmentPreviews(
        ports,
        Array.from(localCasIds),
      );
      if (cancelled) {
        hydrated.revokeAll();
        return;
      }
      threadPreviewRevokeRef.current?.();
      threadPreviewRevokeRef.current = hydrated.revokeAll;
      setThreadAttachmentPreviews(hydrated.byItemId);
    })();
    return () => {
      cancelled = true;
      threadPreviewRevokeRef.current?.();
      threadPreviewRevokeRef.current = null;
    };
  }, [props.quarantinePorts, localCasIds]);

  useEffect(() => {
    if (!props.voicePorts) {
      setVoiceStatus(null);
      return;
    }
    return props.voicePorts.subscribe(setVoiceStatus);
  }, [props.voicePorts]);

  const onAttachClick = () => {
    const input = fileInputRef.current;
    if (!input) {
      return;
    }
    // Yield a frame before the OS picker blocks the webview (Explorer open lag).
    window.setTimeout(() => {
      const picker = input as HTMLInputElement & {
        showPicker?: () => void;
      };
      try {
        if (typeof picker.showPicker === "function") {
          picker.showPicker();
          return;
        }
      } catch {
        // Fall through to click() when showPicker is denied / unavailable.
      }
      input.click();
    }, 0);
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

  const onStagePendingFileList = useCallback((files: ReadonlyArray<File>) => {
    if (files.length === 0) {
      return;
    }
    const stamped = Date.now();
    const next = files.map((file, index) => ({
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
  }, []);

  const onStagePendingFiles = useCallback((files: FileList | null) => {
    if (!files || files.length === 0) {
      return;
    }
    onStagePendingFileList(Array.from(files));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [onStagePendingFileList]);

  const onVoiceNoteCapture = useCallback((file: File) => {
    onStagePendingFileList([file]);
    setStatusLine(
      `Voice note staged · ${file.name} · attach to quarantine when ready · ≠ media upload Pass`,
    );
  }, [onStagePendingFileList]);

  const callBusy = busy
    || (voiceStatus !== null && voiceStatus.phase !== "ended" && voiceStatus.phase !== "idle");

  const onStartVoice = (callType: "voice" | "video") => {
    if (!props.voicePorts || !activeConversation) {
      return;
    }
    if (!dialAllowed) {
      setStatusLine(
        activePeerTrustState === "pending"
          ? "Accept owed · pending invite ≠ contact · Soft L3 invent not claimed"
          : "Not a trusted contact yet · Accept owed · Soft L3 invent not claimed",
      );
      return;
    }
    setMediaConsentCallType(callType);
  };

  const onAllowMediaConsent = async () => {
    if (!props.voicePorts || !activeConversation || !mediaConsentCallType) {
      return;
    }
    if (!dialAllowed) {
      setMediaConsentCallType(null);
      setStatusLine("Accept owed · pending invite ≠ contact · Soft L3 invent not claimed");
      return;
    }
    const callType = mediaConsentCallType;
    setMediaConsentCallType(null);
    setPreferredDial(writePreferredDialType(settingsProfileId, callType));
    setStatusLine(null);
    try {
      await props.voicePorts.startOutgoing({
        peerId: activeConversation.id,
        peerLabel: activeConversation.peerLabel,
        callType,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Call failed";
      setStatusLine(message);
      toast.error(message, { title: "Call failed" });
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
        toast.success("Local history cleared", { title: "Cleared" });
      } catch (error) {
        const message = error instanceof Error ? error.message : "Clear history failed";
        setStatusLine(message);
        toast.error(message, { title: "Clear failed" });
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
          "Deleted · peer sync when online · Soft L3 invent not claimed · Continuity invent false",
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
    const before = getMessageReactions(settingsProfileId, messageId);
    const next = toggleMessageReaction(settingsProfileId, messageId, emoji);
    setReactionStore(next);
    setReactionPickerMessageId(null);
    const after = next[messageId] ?? {};
    const active = (after[emoji] ?? 0) > (before[emoji] ?? 0);
    if (props.reactionSyncPorts) {
      void props.reactionSyncPorts.publishReaction({
        profileId: settingsProfileId,
        messageId,
        emoji,
        active,
        conversationId: activeConversationId ?? undefined,
      }).then(async () => {
        const hydrated = await props.reactionSyncPorts?.hydrateReactions(
          settingsProfileId,
          messageId,
        );
        if (hydrated && props.reactionSyncPorts) {
          await props.reactionSyncPorts.applyHydratedReactions(
            settingsProfileId,
            messageId,
            hydrated,
          );
          setReactionStore(
            writeMessageReactionsMap(settingsProfileId, messageId, hydrated),
          );
        }
      }).catch(() => undefined);
    }
    setStatusLine(
      props.reactionSyncPorts
        ? "Reaction · peer sync when online · Soft L3 invent not claimed · Continuity invent false"
        : "Reaction toggled locally · Soft L3 invent not claimed · ≠ Continuity invent",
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

  /** Quarantine attach staged files · returns items that landed (Files-only or chat Send). */
  const flushPendingAttachmentsToQuarantine = async (): Promise<Readonly<{
    items: ReadonlyArray<QuarantineItem>;
    stagedCount: number;
    firstFailure: string | null;
  }>> => {
    const quarantine = props.quarantinePorts;
    if (!quarantine || pendingAttachments.length === 0) {
      return { items: [], stagedCount: 0, firstFailure: null };
    }
    const staged = pendingAttachments;
    const items: QuarantineItem[] = [];
    let firstFailure: string | null = null;
    for (const row of staged) {
      const bytes = new Uint8Array(await row.file.arrayBuffer());
      const result = await quarantine.attachBytes({
        fileName: row.file.name,
        mimeType: row.file.type || "application/octet-stream",
        bytes,
      });
      if (!result.ok) {
        firstFailure ??= result.reason;
        continue;
      }
      items.push(result.item);
    }
    for (const row of staged) {
      URL.revokeObjectURL(row.previewUrl);
    }
    setPendingAttachments([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    return { items, stagedCount: staged.length, firstFailure };
  };

  const onFlushPendingAttachments = async () => {
    if (!props.quarantinePorts || pendingAttachments.length === 0 || busy) {
      return;
    }
    setBusy(true);
    setStatusLine(null);
    try {
      const { items, stagedCount, firstFailure } = await flushPendingAttachmentsToQuarantine();
      const attached = items.length;
      const last = items[items.length - 1];
      const lastName = last?.fileName ?? "";
      const lastQuarantined = last?.contentAvailabilityState === "quarantined";
      if (attached === 0) {
        setStatusLine(firstFailure ?? t("messenger.attach.failed"));
        return;
      }
      if (attached === 1) {
        setStatusLine(
          lastQuarantined
            ? t("messenger.attach.saved.one.held").replaceAll("{name}", lastName)
            : t("messenger.attach.saved.one").replaceAll("{name}", lastName),
        );
      } else {
        setStatusLine(
          firstFailure
            ? t("messenger.attach.saved.partial")
              .replaceAll("{n}", String(attached))
              .replaceAll("{total}", String(stagedCount))
            : t("messenger.attach.saved.many").replaceAll("{n}", String(attached)),
        );
      }
      await refreshQuarantine();
      toast.success(
        attached === 1
          ? t("messenger.attach.saved.one").replaceAll("{name}", lastName || "file")
          : t("messenger.attach.saved.many").replaceAll("{n}", String(attached)),
        { title: t("messenger.attach.openFiles") },
      );
    } finally {
      setBusy(false);
    }
  };

  const selectProtocol = (next: PrivateTrustProtocolId) => {
    props.ports.setProtocolId(next);
    setProtocolId(props.ports.resolveProtocolId());
    setActiveConversationId(null);
    setStatusLine(
      next === "matrix"
        ? "Matrix · Matrix promote cleartext Pass · Olm product path · dual_login product path · Settings → Matrix · ≠ Olm Pass · ≠ dual_login Pass"
        : next === "nostr"
          ? "Obscur-Nostr · Settings → Protocols · Obscur-Nostr · ≠ invent relay Pass"
          : null,
    );
  };

  /**
   * CRM edges own contact membership (Accept → trusted) · ≠ Nostr relay auto-contact.
   * ensurePeerConversation is best-effort: remaster vite may keep lab Trust while
   * native DM store SQLite is closed (Cut 3) — merge still fills Chats from edges.
   * Leave/remove also drops local conversation residue (ports kept orphans otherwise).
   */
  const onEdgesChanged = async () => {
    if (props.trustPorts) {
      try {
        const edges = await props.trustPorts.listEdges();
        const keep = new Set(
          edges
            .filter((edge) => isTrustHomeListState(edge.state))
            .map((edge) => normalizePeerPubkey(edge.peerPubkey))
            .filter(Boolean),
        );
        if (props.ports.ensurePeerConversation) {
          for (const edge of edges) {
            if (!isTrustHomeListState(edge.state)) {
              continue;
            }
            try {
              await props.ports.ensurePeerConversation(edge.peerPubkey);
            } catch {
              // Best-effort seed · CRM edge remains authoritative via mergePrivateTrustHomeList
            }
          }
        }
        if (props.ports.removeLocalConversation) {
          let rows: ReadonlyArray<PrivateTrustConversationRow> = [];
          try {
            rows = await props.ports.listConversations();
          } catch {
            rows = [];
          }
          for (const row of rows) {
            const id = normalizePeerPubkey(row.id);
            if (!id || keep.has(id)) {
              continue;
            }
            messageOpenedPeersRef.current.delete(id);
            try {
              await props.ports.removeLocalConversation(id);
            } catch {
              // Best-effort prune · chats lane still hides orphans via requireCrmContact
            }
          }
        }
        setActiveConversationId((current) => {
          const cur = normalizePeerPubkey(current ?? "");
          if (cur && !keep.has(cur)) {
            return null;
          }
          return current;
        });
        setThreadProfilePeer((current) => {
          const profile = normalizePeerPubkey(current ?? "");
          if (profile && !keep.has(profile)) {
            return null;
          }
          return current;
        });
      } catch {
        // listEdges miss — still refresh so UI does not keep stale pending
      }
    }
    setCrmEdgesRefreshRequestId((value) => value + 1);
    await refreshConversations();
  };

  const onEdgesChangedRef = useRef(onEdgesChanged);
  onEdgesChangedRef.current = onEdgesChanged;

  // CRM lifecycle / invite over DM carrier — leave demote + OOB add → pending on peer.
  // Group thread fanout ingest must not depend on ingestTrustInvitePlaintext (M4 dual).
  // Retry until live self exists (boot mount often races unlock) · Soft L3 invent false.
  useEffect(() => {
    const carrier = props.dmCarrier;
    if (!carrier) {
      return;
    }
    const trust = props.trustPorts;
    const readSelf = (): string => normalizePeerPubkey(
      props.selfPubkey
      || readViteIdentityRecord(settingsProfileId)?.publicKeyHex
      || readViteSettingsResidue(settingsProfileId).boundIdentityPublicKeyHex
      || "",
    );
    let attachedSelf = "";
    let stopCrm: (() => void) | null = null;
    const attach = (): void => {
      const self = readSelf();
      if (!self || self === attachedSelf) {
        return;
      }
      stopCrm?.();
      attachedSelf = self;
      stopCrm = subscribeDmCarrierTrustCrm({
        carrier,
        selfPeerId: self,
        ingestPlaintext: async (plaintext) => {
          if (isGroupInviteConsentPlaintext(plaintext) && props.joinedGroupsPorts) {
            await applyInboundGroupInviteConsent({
              plaintext,
              selfPubkey: self,
              joinedGroupsPorts: props.joinedGroupsPorts,
            });
            return;
          }
          if (isGroupThreadMsgPlaintext(plaintext) && props.joinedGroupsPorts) {
            const result = await applyInboundGroupThreadMsg({
              plaintext,
              selfPubkey: self,
              joinedGroupsPorts: props.joinedGroupsPorts,
            });
            try {
              (window as Window & { __obscurGroupFanoutIngestLast?: unknown })
                .__obscurGroupFanoutIngestLast = {
                  atUnixMs: Date.now(),
                  self: self.slice(0, 16),
                  ...result,
                  messagePlaintext: result.message?.plaintext?.slice(0, 80),
                };
            } catch {
              // ignore
            }
            return;
          }
          if (
            isTrustLifecyclePlaintext(plaintext)
            && plaintext.includes("group_member_remove")
            && props.joinedGroupsPorts
          ) {
            await applyInboundGroupLifecycle({
              plaintext,
              selfPubkey: self,
              joinedGroupsPorts: props.joinedGroupsPorts,
            });
            return;
          }
          if (!trust?.ingestTrustInvitePlaintext) {
            return;
          }
          await trust.ingestTrustInvitePlaintext(plaintext);
          await onEdgesChangedRef.current();
        },
      });
    };
    attach();
    const timer = window.setInterval(attach, 750);
    const onVisible = (): void => {
      if (document.visibilityState === "visible") {
        attach();
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
      stopCrm?.();
    };
  }, [
    props.dmCarrier,
    props.selfPubkey,
    props.trustPorts,
    props.joinedGroupsPorts,
    settingsProfileId,
  ]);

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
          "Edited · peer sync when online · Soft L3 invent not claimed · Continuity invent false",
        );
      } catch (error) {
        setStatusLine(error instanceof Error ? error.message : "Edit failed");
      } finally {
        setBusy(false);
      }
      return;
    }
    const body = formatReplyQuotedPlaintext(replyCue, draft);
    const hasStaged = pendingAttachments.length > 0;
    // GA1b — staged alone enables Send (messenger path · ≠ Files-only flush).
    if (!body.trim() && !hasStaged) {
      return;
    }
    setBusy(true);
    setStatusLine(null);
    try {
      if (hasStaged && props.quarantinePorts) {
        const { items, firstFailure } = await flushPendingAttachmentsToQuarantine();
        if (items.length === 0) {
          setStatusLine(firstFailure ?? t("messenger.attach.failed"));
          return;
        }
        await refreshQuarantine();
        let placed = 0;
        let placeFailure: string | null = null;
        if (props.ports.sendQuarantineAttachment) {
          // att-v1 peer wire is private_dc-only · remaster stranger face stays nostr for text.
          const attachmentCarrier = protocolId === "matrix" ? protocolId : "private_dc";
          for (const item of items) {
            const placedResult = await props.ports.sendQuarantineAttachment({
              conversationId: activeConversationId,
              carrier: attachmentCarrier,
              attachment: {
                quarantineItemId: item.id,
                fileName: item.fileName,
                mimeType: item.mimeType,
                contentAvailabilityState: item.contentAvailabilityState,
                byteLength: item.byteLength,
              },
            });
            if (!placedResult.ok) {
              placeFailure ??= placedResult.error
                ?? placedResult.reasonCode
                ?? "Attachment send refused";
              continue;
            }
            placed += 1;
          }
        }
        if (placed > 0) {
          setStatusLine(
            placed === 1
              ? `Attachment sent: ${items[0]?.fileName ?? "file"} · peer sync when online`
              : `Attachments sent: ${placed} · peer sync when online`,
          );
        } else if (!body.trim()) {
          setStatusLine(
            placeFailure
              ?? (props.ports.sendQuarantineAttachment
                ? t("messenger.attach.failed")
                : "Saved to Files · chat attach wire unavailable on this carrier"),
          );
          if (!props.ports.sendQuarantineAttachment) {
            toast.success(
              t("messenger.attach.saved.many").replaceAll("{n}", String(items.length)),
              { title: t("messenger.attach.openFiles") },
            );
          }
          await refreshConversations();
          await refreshThread(activeConversationId);
          return;
        }
        if (!body.trim()) {
          await refreshConversations();
          await refreshThread(activeConversationId);
          await refreshUnreadIds(props.ports, settingsProfileId, setUnreadIds);
          return;
        }
      }

      if (!body.trim()) {
        return;
      }
      const result = await props.ports.sendDm({
        conversationId: activeConversationId,
        body,
        carrier: protocolId,
      });
      if (!result.ok) {
        // P1.4 — public-relay dial unpaid honesty · ≠ invent delivered
        setStatusLine(formatPublicRelayOnlyDmSendStatus({
          ok: false,
          protocolId,
          hasDmCarrier: Boolean(props.dmCarrier),
          error: result.error,
          reasonCode: result.reasonCode,
        }));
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
      // B5w / TPS1b — clear local + peer-bus typing · bump presence · never invent delivered Pass.
      const selfPeer = settingsProfileId || "local";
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
      if (props.peerSignalsWirePorts) {
        await props.peerSignalsWirePorts.publishTyping({
          conversationId: activeConversationId,
          isTyping: false,
          fromPeerId: selfPeer,
        }).catch(() => undefined);
        await props.peerSignalsWirePorts.publishPresence({
          peerOrConversationId: activeConversationId,
          lastSeenAtMs: Date.now(),
          fromPeerId: selfPeer,
        }).catch(() => undefined);
        if (result.messageId) {
          await props.peerSignalsWirePorts.publishDeliveryReceipt({
            messageEventId: result.messageId,
            fromPeerId: selfPeer,
            conversationId: activeConversationId,
          }).catch(() => undefined);
        }
      }
      // P1.4 — public-relay-only vs carrier fanout · accepted ≠ delivered
      setStatusLine(formatPublicRelayOnlyDmSendStatus({
        ok: true,
        deliveryStatus: result.deliveryStatus,
        protocolId,
        hasDmCarrier: Boolean(props.dmCarrier),
      }));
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
      // att-v1 peer wire is private_dc-only · remaster stranger face stays nostr for text.
      const attachmentCarrier = protocolId === "matrix" ? protocolId : "private_dc";
      const result = await props.ports.sendQuarantineAttachment({
        conversationId: activeConversationId,
        carrier: attachmentCarrier,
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
        `Attachment sent: ${item.fileName} · peer sync when online`,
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
    // Voice control + Trust CRM invite/lifecycle ride the DM carrier — never chat bubbles.
    const base = thread.filter((message) => (
      !shouldHideVoiceSignalBody(message.body)
      && !isTrustCrmCarrierBody(message.body)
    ));
    if (!showStarredOnly) {
      return base;
    }
    const starred = new Set(starredIds);
    return base.filter((message) => starred.has(message.id));
  }, [showStarredOnly, starredIds, thread]);

  /** MGD1 — thread-scoped media gallery items (attachments in this chat). */
  const threadMediaGalleryItems = useMemo(
    () => collectThreadMediaGalleryItems({
      messages: thread,
      previewByItemId: threadAttachmentPreviews,
    }),
    [thread, threadAttachmentPreviews],
  );

  useEffect(() => {
    setThreadMediaGalleryOpen(false);
  }, [activeConversationId]);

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
    // Mobile / narrow — reveal Search Messages while browsing via scroll · ≠ invent Pass.
    if (narrowViewport) {
      setThreadSearchScrollReveal(true);
      if (threadSearchScrollRevealTimerRef.current != null) {
        window.clearTimeout(threadSearchScrollRevealTimerRef.current);
      }
      threadSearchScrollRevealTimerRef.current = window.setTimeout(() => {
        setThreadSearchScrollReveal(false);
        threadSearchScrollRevealTimerRef.current = null;
      }, 1600);
    }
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

  useEffect(() => () => {
    if (threadSearchScrollRevealTimerRef.current != null) {
      window.clearTimeout(threadSearchScrollRevealTimerRef.current);
      threadSearchScrollRevealTimerRef.current = null;
    }
  }, []);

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

  // HFR11 — stranger: list owns empty · thread stays quiet (no dual empty).
  const threadEmptyVariant = conversations.length === 0
    ? (props.demoFace === true ? null : "no-conversations")
    : activeConversationId === null
      ? "no-selection"
      : visibleThread.length === 0
        ? "empty-thread"
        : null;

  const openTrust = () => openNetwork("people");
  const openContinuity = () => {
    setActiveDoor("settings");
    dispatchRemasterOpenSettingsSection("continuity");
  };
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
      openNetwork("groups");
      setStatusLine(
        `Group hit · open room ${scopeId.slice(0, 12)}… in Network · Soft L3 invent not claimed · ≠ multiparty sync Pass · ≠ cloud search invent`,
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

  /** In-thread Search Messages · local text + media file crumbs · ≠ cloud search invent. */
  useEffect(() => {
    const needle = threadHistoryQuery.trim();
    if (!needle || !activeConversationId) {
      setThreadHistoryHits([]);
      setThreadHistoryBusy(false);
      return;
    }
    let cancelled = false;
    setThreadHistoryBusy(true);
    void (async () => {
      const localHits = matchThreadHistorySearch(
        visibleThread.map((row) => ({
          id: row.id,
          body: row.body,
          attachmentFileName: row.attachment?.fileName ?? null,
          attachmentMimeType: row.attachment?.mimeType ?? null,
        })),
        needle,
      );
      const byId = new Map(localHits.map((hit) => [hit.id, hit]));
      if (props.messageSearchPorts) {
        try {
          const remote = await props.messageSearchPorts.search(needle, 50);
          for (const hit of remote) {
            if (hit.scopeId.trim() !== activeConversationId) {
              continue;
            }
            const id = hit.eventId.trim();
            if (!id || byId.has(id)) {
              continue;
            }
            const label = hit.plaintext.replace(/\s+/g, " ").trim().slice(0, 96);
            byId.set(id, {
              id,
              label: label || id,
              kind: /\.(png|jpe?g|gif|webp|mp4|webm|mov|m4a|mp3|wav|pdf)\b/i.test(label)
                || /^(image|video|audio|application)\//i.test(label)
                ? "media"
                : "text",
            });
          }
        } catch {
          // Local matches still usable · ≠ invent search Pass.
        }
      }
      if (cancelled) {
        return;
      }
      setThreadHistoryHits([...byId.values()].slice(0, 40));
      setThreadHistoryBusy(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [
    activeConversationId,
    props.messageSearchPorts,
    threadHistoryQuery,
    visibleThread,
  ]);

  const chatDensity = compactUi ? "compact" : "default";
  const emptyDensity = chatDensity;

  const threadHeaderActions = activeConversation ? (
    <ChatsThreadHeaderActions
      busy={busy}
      callBusy={callBusy}
      dialAllowed={dialAllowed}
      preferredDial={preferredDial}
      hasTrustPorts={Boolean(props.trustPorts)}
      hasVoicePorts={Boolean(props.voicePorts)}
      canClearHistory={Boolean(props.ports.clearLocalHistory)}
      pinned={isConversationPinned(settingsProfileId, activeConversation.id)}
      muted={isConversationMuted(settingsProfileId, activeConversation.id)}
      archived={isConversationArchived(settingsProfileId, activeConversation.id)}
      unread={isConversationUnread(settingsProfileId, activeConversation.id)}
      starredCount={starredIds.length}
      relativeTimestamps={relativeTimestamps}
      showStarredOnly={showStarredOnly}
      threadEmpty={thread.length === 0}
      mediaCount={threadMediaGalleryItems.length}
      onOpenProfile={props.trustPorts ? () => {
        setThreadProfilePeer(activeConversation.id);
      } : undefined}
      onOpenMedia={props.quarantinePorts || threadMediaGalleryItems.length > 0
        ? () => {
          setThreadMediaGalleryOpen(true);
          setStatusLine(
            threadMediaGalleryItems.length > 0
              ? `Media gallery · ${threadMediaGalleryItems.length} in this chat · ≠ AV Pass · Soft L3 invent not claimed`
              : "No media in this chat yet · Soft L3 invent not claimed",
          );
        }
        : undefined}
      onCopyScopeId={onCopyScopeId}
      onRefreshThread={() => {
        void (async () => {
          try {
            await refreshThread(activeConversation.id);
            setStatusLine("Thread refreshed · ≠ delivered invent · Soft L3 Fixed not claimed");
          } catch (error) {
            setStatusLine(error instanceof Error ? error.message : "Refresh failed");
          }
        })();
      }}
      onLoadOlder={() => {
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
      onTogglePin={onTogglePin}
      onToggleMute={onToggleMute}
      onToggleArchive={onToggleArchive}
      onToggleUnread={onToggleUnread}
      onExportThread={onExportThread}
      onExportStarred={onExportStarred}
      onClearStars={onClearAllStars}
      onToggleRelativeTimestamps={() => setRelativeTimestamps((value) => !value)}
      onJumpLatest={onJumpToLatest}
      onToggleStarredOnly={() => setShowStarredOnly((value) => !value)}
      onClearHistory={() => setClearHistoryConfirm(true)}
      onStartVoice={(type) => {
        void onStartVoice(type);
      }}
    />
  ) : null;

  const doorNodes = {
    settings: (
      <Suspense fallback={SettingsSuspenseFallback}>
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
          trustPorts={props.trustPorts}
          continuityPorts={props.continuityPorts}
          accountSyncPorts={props.accountSyncPorts}
        />
      </Suspense>
    ),
    network: (
      <Suspense fallback={DoorSuspenseFallback}>
        <NetworkDoor
          profileId={settingsProfileId}
          trustPorts={props.trustPorts}
          selfPubkey={props.selfPubkey}
          demoFace={props.demoFace}
          messageSearchPorts={props.messageSearchPorts}
          onEdgesChanged={() => {
            void onEdgesChanged();
          }}
          edgesRefreshRequestId={crmEdgesRefreshRequestId}
          initialScope={networkScope}
          scopeNonce={networkScopeNonce}
          onOpenTrustPeople={() => openNetwork("people")}
          onOpenGlobalSearch={openGlobalSearch}
          onMessageTrusted={openMessageTrustedPeer}
          onOpenSearchHit={
            props.messageSearchPorts ? onOpenSearchHit : undefined
          }
          dmCarrier={props.dmCarrier}
          groups={{
            joinedGroupsPorts: props.joinedGroupsPorts,
            multipartyWire: props.multipartyWire,
            profileId: props.profileId ?? LAB_AUTH_DOOR_DEFAULTS.profileId,
            messageSearchPorts: props.messageSearchPorts,
            pendingOpenGroupId,
            onPendingOpenGroupConsumed: () => setPendingOpenGroupId(null),
            pendingHighlightEventId: pendingGroupHighlightEventId,
            onPendingHighlightEventConsumed: () => setPendingGroupHighlightEventId(null),
            demoFace: props.demoFace,
            trustPorts: props.trustPorts,
          }}
        />
      </Suspense>
    ),
    search: (
      <Suspense fallback={DoorSuspenseFallback}>
        <DiscoveryDoor
          profileId={settingsProfileId}
          trustPorts={props.trustPorts}
          messageSearchPorts={props.messageSearchPorts}
          demoFace={props.demoFace}
          onOpenNetworkPeople={() => openNetwork("people")}
          onOpenAddContact={openAddContact}
          lookupRequestId={searchLookupRequestId}
          lookupPasteSeed={searchLookupPasteSeed}
          onMessageTrusted={openMessageTrustedPeer}
          onEdgesChanged={() => {
            void onEdgesChanged();
          }}
          onOpenSearchHit={
            props.messageSearchPorts ? onOpenSearchHit : undefined
          }
        />
      </Suspense>
    ),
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
  };

  const shellSurfaceKey = chatsActive
    ? "chats"
    : (activeDoor ?? "chats");
  const shellTitle = HUMAN_FIRST_HFR9_SHELL_TITLES[shellSurfaceKey];
  const shellLede = HUMAN_FIRST_HFR9_SHELL_LEDES[shellSurfaceKey];

  return (
    <section
      className={`pt-home pt-shell pt-home--sfi2 pt-home--sfi9${compactUi ? " pt-shell-compact" : ""}${strangerFace ? " pt-home--stranger" : ""}`}
      data-testid="private-trust-home"
      data-obscur-visual={`${S1_VISUAL_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE9_STAMP}`}
      data-hfr9-shell="true"
      data-hfr11={HUMAN_FIRST_HFR11_STAMP}
      data-hfr12={HUMAN_FIRST_HFR12_STAMP}
      data-hfr13={HUMAN_FIRST_HFR13_STAMP}
      data-hfr14={HUMAN_FIRST_HFR14_STAMP}
      data-stranger-first={strangerFace ? "true" : "false"}
      data-sfi2={STRANGER_FIRST_IMPRESSION_WAVE2_STAMP}
      data-sfi9={STRANGER_FIRST_IMPRESSION_WAVE9_STAMP}
      data-compact={compactUi ? "true" : "false"}
      data-shell-surface={shellSurfaceKey}
    >

      <nav
        className="shell-nav-rail"
        data-testid="shell-nav-rail"
        aria-label="Product doors"
      >
        <Button
          type="button"
          size="icon"
          variant={chatsActive ? "primary" : "ghost"}
          className="pt-shell-chats shell-nav-rail-btn"
          data-testid="shell-nav-chats"
          data-obscur-visual="hfr9"
          aria-pressed={chatsActive}
          aria-label="Chats"
          title="Chats"
          onClick={openChats}
        >
          <ShellNavIcon id="chats" />
          <span className="sr-only">Chats</span>
        </Button>

        <ProductDoors
          variant="shell"
          showPanel={false}
          activeDoor={activeDoor}
          onActiveDoorChange={setActiveDoor}
          settings={doorNodes.settings}
          network={doorNodes.network}
          search={doorNodes.search}
          files={doorNodes.files}
        />

        {/* NVD1 — soak aliases remap legacy Trust/Groups tabs → Network scopes */}
        <span className="sr-only" data-lab-soak-panel="true" data-testid="network-door-soak-aliases">
          <button
            type="button"
            data-testid="product-door-tab-trust"
            onClick={() => openNetwork("people")}
          >
            Trust
          </button>
          <button
            type="button"
            data-testid="product-door-tab-groups"
            onClick={() => openNetwork("groups")}
          >
            Groups
          </button>
        </span>
      </nav>

      <div className="pt-shell-stage" data-testid="pt-shell-stage">
        {/* Chats stranger face — no Messages title strip · donor flush list/thread */}
        {chatsActive ? (
          <h1 className="sr-only" data-testid="pt-messages-title">{shellTitle}</h1>
        ) : (
        <header className="pt-home-header pt-shell-header">
          <div className="pt-shell-header-center">
            <p className="brand sr-only" data-testid="pt-brand">Obscur</p>
            <h1 data-testid="pt-messages-title">{shellTitle}</h1>
            {displayName && props.demoFace !== true ? (
              <div className="auth-actions">
                <p className="pt-shell-display-name" data-testid="shell-display-name">
                  {displayName}
                </p>
              </div>
            ) : null}
            {props.demoFace !== true ? (
              <p className="lede pt-shell-lede" data-testid="pt-shell-lede">{shellLede}</p>
            ) : null}
          </div>
          {props.onLock && props.demoFace !== true ? (
            <Button
              type="button"
              variant="outline"
              className="pt-shell-header-lock"
              data-testid="shell-lock"
              onClick={props.onLock}
            >
              Lock
            </Button>
          ) : null}
        </header>
        )}

        <div className="pt-shell-stage-body" data-testid="pt-shell-stage-body">
          <ProductDoors
            variant="shell"
            showTabs={false}
            activeDoor={activeDoor}
            onActiveDoorChange={setActiveDoor}
            settings={doorNodes.settings}
            network={doorNodes.network}
            search={doorNodes.search}
            files={doorNodes.files}
          />

        {chatsActive ? (
          <MessengerShellLayout
            className="pt-shell-main"
            narrow={narrowViewport}
          >
            {props.demoFace !== true ? (
            <div className="pt-carrier-bar" data-testid="pt-carrier-bar" data-lab-soak-panel="true">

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
                    <span data-testid="pt-matrix-cs-honesty">Matrix homeserver path · Matrix promote cleartext Pass · end-to-end encryption Pass not claimed · ≠ Olm Pass</span>
                    </p>

                </div>
              ) : (
                <>
                <p className="pt-transport muted" data-testid="pt-module-face">Module face · not private-trust primary</p>
                </>
              )}
            </div>
            ) : null}

            <ResponsiveShellFrame narrowPane={narrowPane}>

              {narrowPane !== "thread" ? (
        <aside className="pt-list pt-list--pb8v1" aria-label="Conversations" data-testid="conversation-list">
          <span className="sr-only" data-testid="conversation-list-aria-label">Conversations</span>
          <SidebarListChromeView
            activeTab={sidebarListTab}
            onTabChange={setSidebarListTab}
            searchQuery={listFilter}
            onSearchChange={setListFilter}
            chatsUnread={unreadIds.length}
            requestsUnread={trustSidebarLanes.requests.length}
            junkUnread={trustSidebarLanes.junk.length}
            onNewChat={sidebarChatListMode === "group" ? onCreateSidebarGroup : openTrust}
            newChatDisabled={busy || (sidebarChatListMode === "group" && !props.joinedGroupsPorts)}
            chatListMode={sidebarChatListMode}
            onChatListModeChange={(mode) => {
              setSidebarChatListMode(mode);
              if (mode === "group") void refreshJoinedGroupRows();
            }}
            searchPlaceholder={
              sidebarChatListMode === "group"
                ? "Search groups…"
                : "Search users and communities…"
            }
          />
          {/* Donor densify — operator list laundry collapsed · Soft L3 invent not claimed */}
          <details
            className="pt-chats-list-operator-tools"
            data-testid="chats-list-operator-tools"
            data-lab-soak-panel="true"
          >
            <summary
              className="pt-chats-list-operator-tools-summary"
              data-testid="chats-list-operator-tools-summary"
            >
              List tools
            </summary>
          <div className="pt-list-toolbar">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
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
                    {props.demoFace !== true ? (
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
                    ) : null}
                    {props.demoFace !== true ? (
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
                    ) : null}
                    {props.demoFace !== true ? (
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
                    ) : null}
          </details>
          <div className="pt-list-scroll-body" data-testid="conversation-list-scroll-body">
          {sidebarListTab === "requests" || sidebarListTab === "junk" ? (
                  <TriageInboxView
                    variant={sidebarListTab}
                    edges={
                      sidebarListTab === "junk"
                        ? trustSidebarLanes.junk
                        : trustSidebarLanes.requests
                    }
                    busy={busy}
                    onOpenTrust={openTrust}
                    onSelect={(peer) => {
                      void (async () => {
                        openNetwork("people");
                        setStatusLine(
                          sidebarListTab === "junk"
                            ? `Junk peer · ${peer.slice(0, 8)}… · Soft L3 invent not claimed`
                            : `Request · ${peer.slice(0, 8)}… · Soft L3 invent not claimed`,
                        );
                      })();
                    }}
                    onAccept={props.trustPorts ? (peer) => {
                      void (async () => {
                        if (!props.trustPorts) {
                          return;
                        }
                        setBusy(true);
                        try {
                          const accepted = await props.trustPorts.acceptTrustInvite(peer);
                          if (accepted.edge.state !== "trusted") {
                            throw new Error(
                              `Accept did not land trusted · state=${accepted.edge.state}`,
                            );
                          }
                          // Seed Chats membership from CRM Accept (≠ invent from messages / relays).
                          try {
                            await props.ports.ensurePeerConversation?.(peer);
                          } catch {
                            // Native DM seed optional · merge fills from trusted edge
                          }
                          const seedRow: PrivateTrustConversationRow = {
                            id: normalizePeerPubkey(peer),
                            peerLabel: resolvePeerDisplayLabel(
                              peer,
                              accepted.edge.displayLabel,
                            ),
                            preview: "trusted",
                            updatedAtUnixMs: accepted.edge.updatedAtUnixMs || Date.now(),
                          };
                          messageOpenedPeersRef.current.set(seedRow.id, seedRow);
                          await onEdgesChanged();
                          setActiveConversationId(seedRow.id);
                          setSidebarListTab("chats");
                          setActiveDoor(null);
                          setStatusLine(
                            "Trusted contact · Soft L3 invent not claimed · ≠ Nostr auto-contact",
                          );
                        } catch (error) {
                          setStatusLine(error instanceof Error ? error.message : "Accept failed");
                        } finally {
                          setBusy(false);
                        }
                      })();
                    } : undefined}
                    onBlock={props.trustPorts ? (peer) => {
                      void (async () => {
                        if (!props.trustPorts) {
                          return;
                        }
                        setBusy(true);
                        try {
                          await props.trustPorts.setBlocked(peer);
                          await onEdgesChanged();
                          setStatusLine("Moved to Junk · Soft L3 invent not claimed");
                          setSidebarListTab("junk");
                        } catch (error) {
                          setStatusLine(error instanceof Error ? error.message : "Block failed");
                        } finally {
                          setBusy(false);
                        }
                      })();
                    } : undefined}
                    onUnblock={props.trustPorts ? (peer) => {
                      void (async () => {
                        if (!props.trustPorts) {
                          return;
                        }
                        setBusy(true);
                        try {
                          await props.trustPorts.unblockPeer(peer);
                          await onEdgesChanged();
                          setStatusLine("Unblocked · not trusted · Soft L3 invent not claimed");
                        } catch (error) {
                          setStatusLine(error instanceof Error ? error.message : "Unblock failed");
                        } finally {
                          setBusy(false);
                        }
                      })();
                    } : undefined}
                  />
          ) : sidebarChatListMode === "group" ? (
            !props.joinedGroupsPorts ? (
              <EmptyThreadView
                variant="filter-empty"
                density={emptyDensity}
                onClearFilter={() => setSidebarChatListMode("chat")}
              />
            ) : filteredJoinedGroups.length === 0 ? (
              <EmptyThreadView
                variant={joinedGroupRows.length === 0 ? "no-conversations" : "filter-empty"}
                density={emptyDensity}
                demoFace={props.demoFace}
                onClearFilter={joinedGroupRows.length === 0 ? undefined : clearFilter}
                onOpenTrust={joinedGroupRows.length === 0 ? openTrust : undefined}
              />
            ) : (
              <div
                className="pt-conversation-list-section"
                data-testid="conversation-list-section"
                data-section-id="groups"
              >
                {filteredJoinedGroups.map((row) => (
                  <ConversationRowSurface
                    key={row.id}
                    id={row.id}
                    label={row.name.trim() || row.id.slice(0, 12)}
                    preview={row.kind.trim() || "Group"}
                    selected={pendingOpenGroupId === row.id}
                    onSelect={onOpenSidebarGroup}
                    density={chatDensity}
                    metaTime={formatMessageTimestamp(
                      row.joinedAtUnixMs,
                      relativeTimestamps ? "relative" : "clock",
                    )}
                  />
                ))}
              </div>
            )
          ) : conversations.length === 0 ? (
                  <EmptyThreadView
                    variant="no-conversations"
                    density={emptyDensity}
                    demoFace={props.demoFace}
                    onOpenTrust={openTrust}
                    onOpenFiles={props.quarantinePorts ? openFiles : undefined}
                    onOpenContinuity={props.continuityPorts ? openContinuity : undefined}
                  />
          ) : filteredConversations.length === 0 ? (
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
                    <ConversationListSectionHeader
                      label={section.label}
                      sectionId={section.id}
                    />
                    {section.rows.map((row) => {
                      const rowPresenceMs = presenceByConversationId[row.id];
                      const rowPresence = formatLastSeenLabel(
                        typeof rowPresenceMs === "number" ? rowPresenceMs : null,
                        Date.now(),
                      );
                      const rowPresenceDetail = formatConversationRowPresenceDetail(rowPresence);
                      /** Donor densify — offline crumb when unset · ≠ presence sync Pass. */
                      const rowPresenceTone = rowPresence.tone !== "unknown"
                        ? rowPresence.tone
                        : "offline";
                      return (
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
                          presenceTone: rowPresenceTone,
                          presenceDetail: rowPresenceDetail || null,
                        })}
                      />
                      );
                    })}
                  </div>
                ))
              )}
          </div>
          <MessagingListFooterSurface
            connectedLabel="Connected"
            detailLabel={
              configuredRelayCount > 0
                ? `${configuredRelayCount} configured relays`
                : null
            }
            brandLabel="OBSCUR PREVIEW"
            online={configuredRelayCount > 0}
          />
        </aside>
              ) : null}

              {narrowPane !== "list" ? (
              <ThreadColumnFrame
                narrow={narrowPane === "thread"}
              >
          {activeConversation ? (
                    <div
                      className={
                        ga1dActive
                          ? "pt-peer-header pt-peer-header--ga1d pt-peer-header--donor-bar"
                          : "pt-peer-header pt-peer-header--donor-bar"
                      }
                      data-testid="pt-peer-header"
                      data-obscur-visual={ga1dActive ? GA1D_STAMP : undefined}
                    >
                    <ThreadHeaderBar
                      title={resolveNarrowThreadTitle({
                        peerLabel: activeConversation.peerLabel,
                        peerId: activeConversation.id,
                        displayNameHint: displayName || null,
                      })}
                      subtitle={headerPresenceDetail || shortPeerLabel(activeConversation.id)}
                      presenceLabel={headerPresenceLabel}
                      presenceTone={headerPresenceTone}
                      avatarUrl={activeConversation.avatarUrl}
                      className={ga1dActive ? "thread-header-bar--ga1d" : undefined}
                      onBack={narrowPane === "thread" ? backToConversationList : undefined}
                      onOpenProfile={props.trustPorts ? () => {
                        setThreadProfilePeer(activeConversation.id);
                      } : undefined}
                      actions={threadHeaderActions}
                    />
                    </div>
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
                <RemasterConfirmDialog
                  isOpen={Boolean(activeConversation && clearHistoryConfirm)}
                  onClose={() => setClearHistoryConfirm(false)}
                  onConfirm={onConfirmClearHistory}
                  title="Clear local history?"
                  description={
                    activeConversation
                      ? `Removes messages for “${activeConversation.peerLabel}” on this device only.`
                      : "Removes messages on this device only."
                  }
                  confirmLabel="Confirm clear"
                  cancelLabel="Cancel"
                  variant="danger"
                  isLoading={busy}
                  contentTestId="chats-clear-history-confirm"
                  titleTestId="chats-clear-history-confirm-title"
                  descriptionTestId="chats-clear-history-confirm-body"
                  confirmTestId="chats-clear-history-confirm-yes"
                  cancelTestId="chats-clear-history-confirm-no"
                >
                  {props.demoFace !== true ? (
                    <p
                      className="muted"
                      data-lab-soak-panel="true"
                      data-testid="chats-clear-history-confirm-honesty"
                    >
                      Soft L3 invent not claimed · peer remote wipe not claimed.
                    </p>
                  ) : null}
                </RemasterConfirmDialog>
                <MediaDeviceConsentDialog
                  open={Boolean(activeConversation && mediaConsentCallType)}
                  callType={mediaConsentCallType ?? "voice"}
                  peerLabel={activeConversation?.peerLabel ?? "peer"}
                  onCancel={() => setMediaConsentCallType(null)}
                  onAllow={onAllowMediaConsent}
                  busy={busy}
                />
                {activeConversationId && props.demoFace !== true ? (
                  <>
                    <p className="muted" data-testid="chats-thread-list-count">
                      Messages: {visibleThread.length}
                      {" · local thread · Soft L3 invent not claimed · Continuity invent not claimed"}
                    </p>
                    </>
          ) : null}
          {props.demoFace !== true ? (
            <>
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
            </>
          ) : null}
          <div
            className="pt-messages-shell"
            data-testid="pt-messages-shell"
            data-search-reveal={
              threadSearchScrollReveal
              || threadHistoryOpen
              || threadHistoryQuery.trim().length > 0
                ? "true"
                : undefined
            }
          >
          {activeConversation ? (
            <ThreadHistorySearchSurface
              query={threadHistoryQuery}
              onQueryChange={setThreadHistoryQuery}
              hits={threadHistoryHits}
              busy={threadHistoryBusy}
              open={threadHistoryOpen || threadHistoryQuery.trim().length > 0}
              onOpenChange={setThreadHistoryOpen}
              onOpenHit={(id) => {
                setHighlightMessageId(id);
                setThreadHistoryOpen(false);
                setStatusLine(
                  "Opened search hit in chat · Soft L3 invent not claimed · ≠ cloud search invent",
                );
              }}
            />
          ) : null}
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
                demoFace={props.demoFace}
                onOpenTrust={
                  // HFR8 stranger — list owns Trust CTA · thread stays quiet
                  threadEmptyVariant === "no-conversations" && props.demoFace !== true
                    ? openTrust
                    : undefined
                }
                onOpenContinuity={
                  threadEmptyVariant === "no-conversations"
                    && props.continuityPorts
                    && props.demoFace !== true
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
                  (threadEmptyVariant === "empty-thread"
                    || threadEmptyVariant === "no-conversations")
                    && props.quarantinePorts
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
                              mimeType: message.attachment.mimeType,
                              localAvailable: localCasIds.has(chipId),
                              previewUrl: threadAttachmentPreviews[chipId] ?? null,
                              fetchEnabled: Boolean(props.casBlobTransport),
                              fetchBusy: fetchingCasId === chipId,
                              onFetch: () => {
                                void onFetchCasBlob(message);
                              },
                              onSaveToVaultHonesty: () => {
                                setStatusLine(
                                  `Save to Vault honesty · already sandboxed when local · Soft L3 invent not claimed · AV Pass not claimed`,
                                );
                              },
                              onPlayerStatus: (playerMessage) => {
                                setStatusLine(playerMessage);
                              },
                              onOpenPreview: localCasIds.has(chipId) && props.quarantinePorts
                                ? () => {
                                  const hydrated = threadAttachmentPreviews[chipId];
                                  if (hydrated) {
                                    setThreadVaultPreview({
                                      src: hydrated,
                                      fileName: message.attachment?.fileName ?? "attachment",
                                      mimeType: message.attachment?.mimeType,
                                    });
                                    setStatusLine(
                                      `Vault preview · ${message.attachment?.fileName ?? "attachment"} · PiP Pass not claimed · AV Pass not claimed`,
                                    );
                                    return;
                                  }
                                  void (async () => {
                                    try {
                                      const result = await props.quarantinePorts!
                                        .createPreviewObjectUrl(chipId);
                                      if (!result.ok) {
                                        setStatusLine(result.reason ?? "Preview unavailable");
                                        return;
                                      }
                                      setThreadVaultPreview({
                                        src: result.objectUrl,
                                        fileName: message.attachment?.fileName ?? "attachment",
                                        mimeType: message.attachment?.mimeType,
                                      });
                                      setStatusLine(
                                        `Vault preview · ${message.attachment?.fileName ?? "attachment"} · PiP Pass not claimed`,
                                      );
                                    } catch (error) {
                                      setStatusLine(
                                        error instanceof Error ? error.message : "Preview failed",
                                      );
                                    }
                                  })();
                                }
                                : undefined,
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

                {activeConversationId && props.demoFace !== true ? (
                  <details
                    className="chats-thread-note-disclosure"
                    data-testid="chats-thread-note-panel"
                    data-lab-soak-panel="true"
                  >
                    <summary data-testid="chats-thread-note-summary">
                      <span data-testid="chats-thread-note-label">Local note</span>
                      <span className="muted">
                        {threadNoteDraft.trim() ? "Saved on this device" : "Optional"}
                      </span>
                    </summary>
                    <div className="chats-thread-note-disclosure-body">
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
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        data-testid="chats-thread-note-panel-copy"
                        disabled={busy || !threadNoteDraft.trim()}
                        onClick={() => {
                          void (async () => {
                            const ok = await copyMessagePlaintext(threadNoteDraft.trim());
                            setStatusLine(
                              ok
                                ? "Copied note · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                                : "Copy unavailable",
                            );
                          })();
                        }}
                      >
                        Copy
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="sr-only"
                        data-testid="chats-thread-note-panel-copy-copy"
                        disabled={busy || !threadNoteDraft.trim()}
                        onClick={() => {
                          void (async () => {
                            const ok = await copyMessagePlaintext(threadNoteDraft.trim());
                            setStatusLine(
                              ok
                                ? "Copied note · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                                : "Copy unavailable",
                            );
                          })();
                        }}
                      >
                        Copy
                      </Button>
                    </div>
                    </div>
                  </details>
                ) : null}
          <TypingIndicatorSurface
            label={peerTypingPresented}
            className={peerTypingPresented ? "typing-indicator-surface--ga1d" : undefined}
          />
          {peerTypingPresented ? (
            <p
              className="sr-only pt-typing-local-honesty"
              data-testid="typing-local-honesty"
              data-lab-soak-panel="true"
              data-obscur-visual={`${GA1D_STAMP} ${TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP}`}
            >
              {t("messenger.typing.localHonesty")}
            </p>
          ) : null}
          {/* HFR8 stranger — composer only with an active chat · ≠ lab always-on dock */}
          {activeConversationId || props.demoFace !== true ? (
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
                      // B5w / TPS1b — local + peer-bus typing · ≠ typing sync Pass.
                      const isTyping = value.trim().length > 0;
                      if (props.productSignalsPorts) {
                        void props.productSignalsPorts.setTyping({
                          conversationId,
                          isTyping,
                        }).catch(() => undefined);
                      }
                      if (props.peerSignalsWirePorts) {
                        void props.peerSignalsWirePorts.publishTyping({
                          conversationId,
                          isTyping,
                          fromPeerId: settingsProfileId || "local",
                        }).catch(() => undefined);
                      }
                    }
                  }}
            onSend={onSend}
            disabled={!activeConversationId}
            busy={busy}
            placeholder={editingMessageId
              ? "Edit local message…"
              : HUMAN_FIRST_HFR8_COMPOSER_PLACEHOLDER}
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
                  onVoiceNoteCapture={props.quarantinePorts ? onVoiceNoteCapture : undefined}
                  voiceNoteDisabled={!props.quarantinePorts || busy}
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
          ) : null}
                {props.quarantinePorts
                  && (props.demoFace !== true || Boolean(activeConversationId)) ? (
                  <>
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*,video/*,audio/*,.pdf,.txt,.zip,.7z,.rar,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.json"
                      className="sr-only"
                      data-testid="quarantine-file-input"
                      onChange={(event) => {
                        onStagePendingFiles(event.target.files);
                      }}
                    />
                    {/* HFR11 / stranger — Files door owns Transfers; keep attach input only. */}
                    {props.demoFace === true ? null : (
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
                    )}
                  </>
                ) : null}
              </ThreadColumnFrame>
              ) : null}
            </ResponsiveShellFrame>
          </MessengerShellLayout>
        ) : null}
        </div>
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
            demoFace={props.demoFace}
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
      {props.trustPorts ? (
        <ConnectionProfilePanel
          open={threadProfilePeer !== null}
          peerPubkey={threadProfilePeer}
          ports={props.trustPorts}
          resolvedDisplayLabel={
            threadProfilePeer
              ? (
                trustEdges.find(
                  (row) => normalizePeerPubkey(row.peerPubkey) === normalizePeerPubkey(threadProfilePeer),
                )?.displayLabel
                ?? activeConversation?.peerLabel
                ?? null
              )
              : null
          }
          resolvedAvatarUrl={
            threadProfilePeer
              ? (
                trustEdges.find(
                  (row) => normalizePeerPubkey(row.peerPubkey) === normalizePeerPubkey(threadProfilePeer),
                )?.avatarUrl
                ?? activeConversation?.avatarUrl
                ?? null
              )
              : null
          }
          presenceLabel={
            threadProfilePeer
              ? (
                (() => {
                  const ms = presenceByConversationId[threadProfilePeer];
                  if (typeof ms !== "number") {
                    return peerLastSeenAtMs && activeConversation?.id === threadProfilePeer
                      ? headerPresenceLabel
                      : null;
                  }
                  return presentLastSeenLabel(formatLastSeenLabel(ms, Date.now()), t) || null;
                })()
              )
              : null
          }
          onClose={() => setThreadProfilePeer(null)}
          onChanged={(message) => {
            setStatusLine(message);
            void onEdgesChanged();
          }}
          onMessageTrusted={() => {
            setThreadProfilePeer(null);
            setStatusLine(
              "Already in thread · Soft L3 invent not claimed · messages never invent contacts",
            );
          }}
        />
      ) : null}
      {threadMediaGalleryOpen && activeConversation ? (
        <MediaGalleryOverlayView
          open
          items={threadMediaGalleryItems}
          title={`Media · ${activeConversation.peerLabel}`}
          subtitle="This chat · Files → Browse media still covers vault-wide items · ≠ AV Pass · Soft L3 invent not claimed"
          onClose={() => setThreadMediaGalleryOpen(false)}
          onSelect={(attachmentId) => {
            const id = attachmentId.trim().toLowerCase();
            const messageId = findThreadMessageIdForAttachment(thread, id);
            const attachment = thread.find(
              (message) => message.attachment?.quarantineItemId.trim().toLowerCase() === id,
            )?.attachment;
            setThreadMediaGalleryOpen(false);
            if (messageId) {
              setHighlightMessageId(messageId);
            }
            const mime = String(attachment?.mimeType ?? "").toLowerCase();
            const canPreview =
              mime.startsWith("image/") ||
              mime.startsWith("video/") ||
              mime.startsWith("audio/");
            if (!canPreview || !props.quarantinePorts || !attachment) {
              return;
            }
            const hydrated = threadAttachmentPreviews[id];
            if (hydrated) {
              setThreadVaultPreview({
                src: hydrated,
                fileName: attachment.fileName,
                mimeType: attachment.mimeType,
              });
              setStatusLine(
                `Vault preview · ${attachment.fileName} · PiP Pass not claimed · AV Pass not claimed`,
              );
              return;
            }
            void (async () => {
              try {
                const preview = await props.quarantinePorts!.createPreviewObjectUrl(id);
                if (!preview.ok) {
                  setStatusLine(preview.reason ?? "Preview unavailable");
                  return;
                }
                setThreadVaultPreview({
                  src: preview.objectUrl,
                  fileName: attachment.fileName,
                  mimeType: attachment.mimeType,
                });
                setStatusLine(
                  `Vault preview · ${attachment.fileName} · PiP Pass not claimed · Soft L3 invent not claimed`,
                );
              } catch (error) {
                setStatusLine(
                  error instanceof Error
                    ? error.message
                    : "Preview failed · Soft L3 invent not claimed",
                );
              }
            })();
          }}
        />
      ) : null}
      {threadVaultPreview ? (
        <VaultPreviewDoor
          open
          src={threadVaultPreview.src}
          fileName={threadVaultPreview.fileName}
          mimeType={threadVaultPreview.mimeType}
          metaLine="Locally Synchronized · Chat source"
          onClose={() => {
            const src = threadVaultPreview.src;
            const hydrated = Object.values(threadAttachmentPreviews).includes(src);
            setThreadVaultPreview(null);
            if (!hydrated) {
              props.quarantinePorts?.revokePreviewObjectUrl(src);
            }
          }}
          onOpenSourceChat={() => {
            setStatusLine(
              "Source chat · already on this thread · Soft L3 invent not claimed",
            );
          }}
          onOpenVaultFolder={() => {
            openFiles();
            setStatusLine(
              "Files door · vault folder · Soft L3 invent not claimed · AV Pass not claimed",
            );
          }}
          onCopySource={() => {
            void (async () => {
              try {
                await navigator.clipboard.writeText(threadVaultPreview.fileName);
                setStatusLine(
                  "Copied source name · Soft L3 invent not claimed · Continuity invent not claimed",
                );
              } catch {
                setStatusLine("Copy unavailable");
              }
            })();
          }}
          onFavorite={() => {
            setStatusLine(
              "Favorite kept local honesty · Soft L3 invent not claimed · vault favorites Pass not claimed",
            );
          }}
          onSaveToVault={() => {
            setStatusLine(
              "Save to Vault honesty · already sandboxed when local · Soft L3 invent not claimed · AV Pass not claimed",
            );
          }}
          onRemove={() => {
            setStatusLine(
              "Remove from vault honesty · use Files discard · Soft L3 invent not claimed · AV Pass not claimed",
            );
          }}
          onPlayerStatus={(playerMessage) => {
            setStatusLine(playerMessage);
          }}
        />
      ) : null}
    </section>
  );
}
